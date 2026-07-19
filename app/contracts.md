# API Contracts & Integration Plan

## Overview
Backend implementation for professional portfolio with admin panel and contact form email functionality.

## Mock Data Location
- **File**: `/app/frontend/src/data/mock.js`
- **Usage**: Currently used by all frontend components (Hero, About, Projects, Contact)
- **Action**: Will be replaced with API calls

---

## Database Models

### 1. Portfolio Model
```
{
  _id: ObjectId,
  personal: {
    name: String,
    title: String,
    tagline: String,
    phone: String,
    email: String,
    location: String,
    linkedin: String,
    github: String,
    whatsapp: String,
    bio: String
  },
  skills: {
    [category: String]: [String]
  },
  projects: [{
    id: Number,
    title: String,
    subtitle: String,
    period: String,
    description: String,
    tech: [String],
    highlights: [String],
    github: String,
    featured: Boolean
  }],
  education: [{
    degree: String,
    institution: String,
    location: String,
    period: String,
    highlights: [String],
    gpa: String
  }],
  certifications: [{
    title: String,
    issuer: String,
    date: String,
    credential: String
  }],
  achievements: [String],
  languages: [{
    name: String,
    proficiency: String
  }],
  stats: {
    experience: String,
    projects: String,
    certifications: String,
    contributions: String
  },
  updatedAt: Date
}
```

### 2. Admin Model
```
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  createdAt: Date
}
```

### 3. Contact Submission Model
```
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String (enum: ['new', 'read']),
  createdAt: Date
}
```

---

## API Endpoints

### Public Endpoints

#### GET `/api/portfolio`
- **Description**: Get portfolio data
- **Auth**: None
- **Response**: Portfolio object
- **Frontend Usage**: Hero, About, Projects, Contact components on load

#### POST `/api/contact`
- **Description**: Submit contact form and send email
- **Auth**: None
- **Body**: { name, email, subject, message }
- **Response**: { success: true, message: "Message sent successfully" }
- **Integration**: Resend email service
- **Frontend Usage**: Contact.jsx form submission

### Protected Endpoints (Admin)

#### POST `/api/admin/login`
- **Description**: Admin login
- **Auth**: None
- **Body**: { email, password }
- **Response**: { token: JWT, admin: { name, email } }
- **Frontend Usage**: Admin login page

#### PUT `/api/admin/portfolio/personal`
- **Description**: Update personal information
- **Auth**: JWT required
- **Body**: personal object
- **Response**: Updated portfolio

#### PUT `/api/admin/portfolio/skills`
- **Description**: Update skills
- **Auth**: JWT required
- **Body**: skills object
- **Response**: Updated portfolio

#### POST `/api/admin/portfolio/projects`
- **Description**: Add new project
- **Auth**: JWT required
- **Body**: project object
- **Response**: Updated portfolio

#### PUT `/api/admin/portfolio/projects/:id`
- **Description**: Update project
- **Auth**: JWT required
- **Body**: project object
- **Response**: Updated portfolio

#### DELETE `/api/admin/portfolio/projects/:id`
- **Description**: Delete project
- **Auth**: JWT required
- **Response**: Updated portfolio

#### PUT `/api/admin/portfolio/education`
- **Description**: Update education
- **Auth**: JWT required
- **Body**: education array
- **Response**: Updated portfolio

#### PUT `/api/admin/portfolio/certifications`
- **Description**: Update certifications
- **Auth**: JWT required
- **Body**: certifications array
- **Response**: Updated portfolio

#### GET `/api/admin/contacts`
- **Description**: Get all contact submissions
- **Auth**: JWT required
- **Response**: Array of contact submissions

---

## Frontend Integration Plan

### 1. Remove Mock Data Usage
- Create API service file: `/app/frontend/src/services/api.js`
- Update components to fetch from API instead of mock.js

### 2. Components to Update
- **Hero.jsx**: Fetch portfolio data on mount
- **About.jsx**: Use portfolio data from API
- **Projects.jsx**: Use projects from API
- **Contact.jsx**: Submit form to `/api/contact`

### 3. Admin Panel (Future Enhancement)
- Create admin login page
- Create admin dashboard with CRUD for all sections
- Protected routes with JWT authentication

---

## Integration Requirements

### 1. Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Admin seed script to create initial admin user

### 2. Email Service (Resend)
- Emergent-managed Resend integration
- Send email on contact form submission
- Email template for contact notifications

---

## Seed Data
- Initial portfolio data will be seeded from mock.js
- Admin user will be created via seed script
- Default credentials: TBD after auth integration

---

## Testing Plan
1. Test all public endpoints (GET portfolio, POST contact)
2. Test admin authentication (login)
3. Test admin CRUD operations
4. Test email sending functionality
5. Test frontend-backend integration
