from pydantic import BaseModel, EmailStr, Field
from typing import List, Dict, Optional
from datetime import datetime

# Portfolio Models
class PersonalInfo(BaseModel):
    name: str
    title: str
    tagline: str
    phone: str
    email: EmailStr
    location: str
    linkedin: str
    github: str
    whatsapp: str
    bio: str

class Project(BaseModel):
    id: int
    title: str
    subtitle: str
    period: str
    description: str
    tech: List[str]
    highlights: List[str]
    github: str
    featured: bool = False

class Education(BaseModel):
    degree: str
    institution: str
    location: str
    period: str
    highlights: List[str] = []
    gpa: Optional[str] = None

class Certification(BaseModel):
    title: str
    issuer: str
    date: str
    credential: str = ""

class Language(BaseModel):
    name: str
    proficiency: str

class Stats(BaseModel):
    experience: str
    projects: str
    certifications: str
    contributions: str

class Portfolio(BaseModel):
    personal: PersonalInfo
    skills: Dict[str, List[str]]
    projects: List[Project]
    education: List[Education]
    certifications: List[Certification]
    achievements: List[str]
    languages: List[Language]
    stats: Stats

# Auth Models
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class LoginResponse(BaseModel):
    email: str
    name: str
    role: str

# Contact Models
class ContactSubmission(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactResponse(BaseModel):
    success: bool
    message: str
