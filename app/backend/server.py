from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, Request, Response, HTTPException, Depends
from fastapi.responses import JSONResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from datetime import datetime, timezone, timedelta
from bson import ObjectId

from models import (
    Portfolio, PersonalInfo, Project, Education, Certification,
    LoginRequest, LoginResponse, ContactSubmission, ContactResponse
)
from auth_utils import (
    hash_password, verify_password, create_access_token,
    create_refresh_token, get_current_user
)
from email_utils import send_email
from seed import seed_admin, seed_portfolio

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'portfolio_db')]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.environ.get("FRONTEND_URL", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event
@app.on_event("startup")
async def startup_db():
    await seed_admin(db)
    await seed_portfolio(db)
    logger.info("Database seeded successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# Helper function for brute force protection
async def check_brute_force(identifier: str):
    \"\"\"Check if identifier is locked out due to failed attempts\"\"\"
    attempts = await db.login_attempts.find_one({"identifier": identifier})
    if not attempts:
        return False
    
    if attempts["count"] >= 5:
        lockout_until = attempts["last_attempt"] + timedelta(minutes=15)
        if datetime.now(timezone.utc) < lockout_until:
            return True
        else:
            # Lockout expired, reset
            await db.login_attempts.delete_one({"identifier": identifier})
    return False

async def record_failed_attempt(identifier: str):
    \"\"\"Record a failed login attempt\"\"\"
    await db.login_attempts.update_one(
        {"identifier": identifier},
        {
            "$inc": {"count": 1},
            "$set": {"last_attempt": datetime.now(timezone.utc)}
        },
        upsert=True
    )

async def clear_failed_attempts(identifier: str):
    \"\"\"Clear failed login attempts after successful login\"\"\"
    await db.login_attempts.delete_one({"identifier": identifier})

# ============= PUBLIC ENDPOINTS =============

@api_router.get("/")
async def root():
    return {"message": "Portfolio API"}

@api_router.get("/portfolio")
async def get_portfolio():
    \"\"\"Get portfolio data (public)\"\"\"
    portfolio = await db.portfolio.find_one({}, {"_id": 0})
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio

@api_router.post("/contact", response_model=ContactResponse)
async def submit_contact(contact: ContactSubmission):
    \"\"\"Submit contact form and send email\"\"\"
    # Save to database
    contact_dict = contact.dict()
    contact_dict["status"] = "new"
    contact_dict["created_at"] = datetime.now(timezone.utc)
    await db.contacts.insert_one(contact_dict)
    
    # Send email to portfolio owner
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@portfolio.com")
    html_content = f\"\"\"
    <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #06b6d4;">New Contact Form Submission</h2>
            <p><strong>From:</strong> {contact.name} ({contact.email})</p>
            <p><strong>Subject:</strong> {contact.subject}</p>
            <hr style="border: 1px solid #e2e8f0; margin: 20px 0;">
            <h3>Message:</h3>
            <p style="background-color: #f8fafc; padding: 15px; border-left: 4px solid #06b6d4;">
                {contact.message}
            </p>
            <hr style="border: 1px solid #e2e8f0; margin: 20px 0;">
            <p style="color: #64748b; font-size: 12px;">
                This email was sent from your portfolio contact form.
            </p>
        </body>
    </html>
    \"\"\"
    
    try:
        await send_email(
            recipient_email=admin_email,
            subject=f"Portfolio Contact: {contact.subject}",
            html_content=html_content,
            reply_to=contact.email
        )
        return ContactResponse(success=True, message="Message sent successfully")
    except Exception as e:
        logger.error(f"Failed to send contact email: {e}")
        # Still return success since message is saved in DB
        return ContactResponse(success=True, message="Message received")

# ============= AUTH ENDPOINTS =============

@api_router.post("/auth/login", response_model=LoginResponse)
async def login(request: Request, response: Response, login_req: LoginRequest):
    \"\"\"Admin login\"\"\"
    email = login_req.email.lower()
    identifier = f"{request.client.host}:{email}"
    
    # Check brute force protection
    if await check_brute_force(identifier):
        raise HTTPException(status_code=429, detail="Too many failed attempts. Try again in 15 minutes.")
    
    # Find user
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(login_req.password, user["password_hash"]):
        await record_failed_attempt(identifier)
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Clear failed attempts on successful login
    await clear_failed_attempts(identifier)
    
    # Create tokens
    user_id = str(user["_id"])
    access_token = create_access_token(user_id, email)
    refresh_token = create_refresh_token(user_id)
    
    # Set cookies
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=900,
        path="/"
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=604800,
        path="/"
    )
    
    return LoginResponse(
        email=user["email"],
        name=user["name"],
        role=user.get("role", "user")
    )

@api_router.get("/auth/me")
async def get_me(request: Request):
    \"\"\"Get current user\"\"\"
    user = await get_current_user(request, db)
    return user

@api_router.post("/auth/logout")
async def logout(response: Response):
    \"\"\"Logout user\"\"\"
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out successfully"}

# ============= ADMIN ENDPOINTS =============

@api_router.put("/admin/portfolio/personal")
async def update_personal_info(request: Request, personal: PersonalInfo):
    \"\"\"Update personal information (admin only)\"\"\"
    await get_current_user(request, db)  # Verify authentication
    
    result = await db.portfolio.update_one(
        {},
        {
            "$set": {
                "personal": personal.dict(),
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return {"message": "Personal info updated successfully"}

@api_router.put("/admin/portfolio/skills")
async def update_skills(request: Request, skills: dict):
    \"\"\"Update skills (admin only)\"\"\"
    await get_current_user(request, db)
    
    result = await db.portfolio.update_one(
        {},
        {
            "$set": {
                "skills": skills,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return {"message": "Skills updated successfully"}

@api_router.post("/admin/portfolio/projects")
async def add_project(request: Request, project: Project):
    \"\"\"Add new project (admin only)\"\"\"
    await get_current_user(request, db)
    
    # Get current projects to determine next ID
    portfolio = await db.portfolio.find_one({})
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    current_projects = portfolio.get("projects", [])
    next_id = max([p["id"] for p in current_projects], default=0) + 1
    project_dict = project.dict()
    project_dict["id"] = next_id
    
    result = await db.portfolio.update_one(
        {},
        {
            "$push": {"projects": project_dict},
            "$set": {"updated_at": datetime.now(timezone.utc)}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return {"message": "Project added successfully", "project_id": next_id}

@api_router.put("/admin/portfolio/projects/{project_id}")
async def update_project(request: Request, project_id: int, project: Project):
    \"\"\"Update project (admin only)\"\"\"
    await get_current_user(request, db)
    
    project_dict = project.dict()
    project_dict["id"] = project_id
    
    result = await db.portfolio.update_one(
        {"projects.id": project_id},
        {
            "$set": {
                "projects.$": project_dict,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return {"message": "Project updated successfully"}

@api_router.delete("/admin/portfolio/projects/{project_id}")
async def delete_project(request: Request, project_id: int):
    \"\"\"Delete project (admin only)\"\"\"
    await get_current_user(request, db)
    
    result = await db.portfolio.update_one(
        {},
        {
            "$pull": {"projects": {"id": project_id}},
            "$set": {"updated_at": datetime.now(timezone.utc)}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return {"message": "Project deleted successfully"}

@api_router.put("/admin/portfolio/education")
async def update_education(request: Request, education: list):
    \"\"\"Update education (admin only)\"\"\"
    await get_current_user(request, db)
    
    result = await db.portfolio.update_one(
        {},
        {
            "$set": {
                "education": education,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return {"message": "Education updated successfully"}

@api_router.put("/admin/portfolio/certifications")
async def update_certifications(request: Request, certifications: list):
    \"\"\"Update certifications (admin only)\"\"\"
    await get_current_user(request, db)
    
    result = await db.portfolio.update_one(
        {},
        {
            "$set": {
                "certifications": certifications,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return {"message": "Certifications updated successfully"}

@api_router.get("/admin/contacts")
async def get_contacts(request: Request):
    \"\"\"Get all contact submissions (admin only)\"\"\"
    await get_current_user(request, db)
    
    contacts = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return contacts

# Include the router in the main app
app.include_router(api_router)
