import os
import logging
from datetime import datetime, timezone
from auth_utils import hash_password, verify_password

logger = logging.getLogger(__name__)

async def seed_admin(db):
    """Seed admin user and create necessary indexes"""
    # Create indexes
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@portfolio.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "Admin@12345")
    
    existing = await db.users.find_one({"email": admin_email})
    
    if existing is None:
        hashed = hash_password(admin_password)
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hashed,
            "name": "Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc)
        })
        logger.info(f"Admin user created: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}}
        )
        logger.info(f"Admin password updated for: {admin_email}")
    
    # Write credentials to test_credentials.md
    credentials_content = f"""# Test Credentials

## Admin Account
- **Email**: {admin_email}
- **Password**: {admin_password}
- **Role**: admin

## Auth Endpoints
- POST `/api/auth/login` - Admin login
- GET `/api/auth/me` - Get current user
- POST `/api/auth/logout` - Logout

## Portfolio Endpoints
- GET `/api/portfolio` - Get portfolio data (public)
- PUT `/api/admin/portfolio/*` - Update portfolio (admin only)

## Contact Endpoints
- POST `/api/contact` - Submit contact form (public)
- GET `/api/admin/contacts` - Get all contacts (admin only)
"""
    
    try:
        with open("/app/memory/test_credentials.md", "w") as f:
            f.write(credentials_content)
        logger.info("Test credentials written to /app/memory/test_credentials.md")
    except Exception as e:
        logger.error(f"Failed to write test credentials: {e}")

async def seed_portfolio(db):
    """Seed initial portfolio data if not exists"""
    existing = await db.portfolio.find_one({})
    if existing:
        logger.info("Portfolio data already exists, skipping seed")
        return
    
    initial_portfolio = {
        "personal": {
            "name": "Shabbar Husnain",
            "title": "Software Engineer | Data Analyst | Python | MySQL | Excel | PowerBI | Kotlin",
            "tagline": "AI-Driven Dev | Full-stack Dev | Python Dev | Solution Architect",
            "phone": "+92 344-1162115",
            "email": "Shabbarhusnain123@gmail.com",
            "location": "Chiniot, Punjab, Pakistan",
            "linkedin": "https://linkedin.com/in/shabbar-dev",
            "github": "https://github.com/shabbarhusnain",
            "whatsapp": "https://wa.me/923441162115", # Make sure this is correct
            "bio": "Software Engineering graduate with a strong foundation in C++, Python, Machine Learning, Data Analysis, and full-stack development. Experienced in building AI-powered applications, mobile apps, and data-driven solutions. Skilled in data cleaning, exploratory data analysis, model training, and developing scalable applications using modern technologies. Passionate about solving real-world problems through technology and continuous learning."
        },
        "skills": {
            "Programming Languages": ["Python", "Kotlin", "C++", "SQL", "JavaScript"],
            "Web Development": ["React.js", "FastAPI", "Vite", "RESTful APIs", "Tailwind CSS"],
            "Machine Learning & Data Science": ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Data Cleaning", "Data Preprocessing", "Feature Engineering", "Model Training", "Data Visualization"],
            "Mobile Development": ["Android Development", "Kotlin", "MVVM Architecture"],
            "Databases & Cloud": ["MySQL", "NoSQL", "Firebase Authentication", "Cloud Firestore", "Firebase Storage"],
            "Tools & Technologies": ["MS Excel", "Power BI", "Google Colab", "VS Code", "PyCharm", "Jupyter Notebook", "Android Studio", "Git", "GitHub", "HuggingFace"]
        },
        "projects": [
            {
                "id": 1,
                "title": "Rozgar Connector",
                "subtitle": "Service Marketplace - Android Application",
                "period": "Dec 2025 - Present",
                "description": "A professional Android-based job marketplace connecting skilled/unskilled workers with employers across Pakistan. Comprehensive service marketplace with an Android application for users and a web-based admin panel.",
                "tech": ["Kotlin", "Firebase", "React", "Vite", "MVVM", "Cloud Firestore", "Model-view-viewmodel (MVVM)"],
                "highlights": [
                    "Built for scalability and maintainable code using Clean Architecture (MVVM).",
                    "Integrated Firebase Phone Auth (OTP), Firestore (NoSQL), and Firebase Storage for secure document handling.",
                    "Sophisticated role-based routing for Seekers and Providers with Admin-controlled verification status.",
                    "Leveraged Firebase Free Tier for a fully functional, serverless backend.",
                    "Custom Province/District matching system (No-Maps approach) tailored for the local market."
                ],
                "github": "https://github.com/shabbarhusnain/RozgarConnector-Android-App",
                "featured": True
            },
            {
                "id": 2,
                "title": "M3GEN",
                "subtitle": "Intelligent Chatbot",
                "period": "July 2025 - Aug 2025", # Assuming from resume
                "description": "Built an intelligent assistant capable of understanding documents, answering complex queries, and performing tasks.",
                "tech": ["Python", "FastAPI", "React", "Tailwind CSS", "NLP"],
                "highlights": [
                    "Document understanding and processing capabilities",
                    "Complex query handling with context awareness",
                    "Task automation features"
                ],
                "github": "https://github.com/shabbarhusnain",
                "featured": True
            },
            {
                "id": 3,
                "title": "Friend",
                "subtitle": "Memory-based AI Chatbot",
                "period": "Oct 2025 - Nov 2025", # Assuming from resume
                "description": "Developed a personalized conversational chatbot with customizable personas and long-term memory capabilities.",
                "tech": ["Python", "React", "Vite", "Dolphin Llama 3", "Web Application Development"],
                "highlights": [
                    "Customizable AI personas",
                    "Long-term memory capabilities for context retention",
                    "Offline AI model (Dolphin Llama 3)",
                    "Personalized conversational experience",
                    "Problem Solving"
                ],
                "github": "https://github.com/shabbarhusnain",
                "featured": False
            },
            {
                "id": 4,
                "title": "AI Voice Terminal based Assistant",
                "subtitle": "MacBook Voice Assistant",
                "period": "Aug 2025 - Sep 2025", # Assuming from resume
                "description": "Developed a MacBook voice assistant that can perform tasks using voice commands.",
                "tech": ["Python", "Speech Recognition", "NLP"],
                "highlights": [
                    "Voice command processing",
                    "Task automation through voice",
                    "MacBook system integration"
                ],
                "github": "https://github.com/shabbarhusnain",
                "featured": False
            }
        ],
        "education": [
            {
                "degree": "Bachelor of Science, Computer Software Engineering",
                "institution": "Government College University Faisalabad",
                "location": "Punjab, Pakistan",
                "period": "2022 - Present",
                "highlights": ["Data Analysis, Machine learning models, app development"],
                "gpa": "Final Year Project: 103/120"
            },
            {
                "degree": "ICS, Computer Science",
                "institution": "Pearls International College, Bhawana",
                "location": "Punjab, Pakistan",
                "period": "Apr 2019 - May 2021", # Assuming from LinkedIn
                "highlights": []
            }
        ],
        "certifications": [
            {"title": "Introduction to Data Analysis Using Python", "issuer": "Google (Coursera)", "date": "Feb 2026", "credential": "VFLTLNRORN12"},
            {"title": "Foundations of Data Science", "issuer": "Google (Coursera)", "date": "Feb 2026", "credential": "NL96VA263/XY"},
            {"title": "Foundations of Cybersecurity", "issuer": "Google (Coursera)", "date": "Jan 2026", "credential": "DK75R4DZKDFL"},
            {"title": "Hello, Python!", "issuer": "Google (Coursera)", "date": "Jan 2026", "credential": "RJGXW0EZWF0L"},
            {"title": "Advanced Python for AI/ML", "issuer": "Parker Russell AJS CA", "date": "2025", "credential": "" }
        ],
        "achievements": [
            "Successfully completed Final Year Project - Rozgar Connector. Obtained: 103/120",
            "Consistently recognized for strong project development and problem-solving skills",
            "Actively building open-source projects and contributing on GitHub",
            "Complete Kaggle short Courses of AI/ML",
            "Practices on multiple Kaggle datasets for data analysis and model training"
        ],
        "languages": [
            {"name": "Urdu", "proficiency": "Native"},
            {"name": "English", "proficiency": "Professional Working Proficiency"}
        ],
        "stats": {
            "experience": "2+ Years",
            "projects": "10+",
            "certifications": "5+",
            "contributions": "43"
        },
        "updated_at": datetime.now(timezone.utc)
    }
    
    await db.portfolio.insert_one(initial_portfolio)
    logger.info("Portfolio data seeded successfully")
