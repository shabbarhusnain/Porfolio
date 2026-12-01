export const portfolioData = {
  personal: {
    name: "Shabbar Husnain",
    title: "Full-Stack Web Developer | React & Django",
    tagline: "I build web applications across the frontend and backend, bringing together React interfaces with Django and REST APIs. I enjoy taking projects from requirements through implementation and testing, and I’m continuing to grow my frontend skills through hands-on work.",
    phone: "+92 344-1162115",
    email: "Shabbarhusnain123@gmail.com",
    location: "Chiniot, Punjab, Pakistan",
    linkedin: "https://linkedin.com/in/shabbar-dev",
    github: "https://github.com/shabbarhusnain",
    whatsapp: "https://wa.me/923441162115",
    bio: ""
  },
  
  skills: {
    "Backend Development": ["Python", "Django", "Django REST Framework (project experience)"],
    "Frontend Development": ["HTML", "CSS", "JavaScript", "React"],
    "Data & Storage": ["SQLite", "Firebase", "Cloud Firestore"],
    "Tools": ["Git", "GitHub", "AI-assisted development"]
  },
  
  projects: [
    {
      id: 1,
      title: "Rozgar Connector",
      subtitle: "Worker and employer marketplace",
      description: "A marketplace concept for connecting employers with skilled and daily-wage workers in Pakistan, inspired by on-demand services. The project pairs an Android app with a Firebase-hosted web admin panel.",
      contribution: "I led the project end to end: defining requirements and architecture, directing AI-assisted implementation, reviewing the code, integrating the work, and testing the main flows.",
      recognition: "Scored 103/120 in a 6-credit-hour university project evaluation.",
      tech: ["Kotlin", "Firebase", "Cloud Firestore", "Firebase Hosting"],
      demo: "https://rozgar-connector-b28d3.web.app/login",
      codeLinks: [
        { label: "Android app source", url: "https://github.com/shabbarhusnain/RozgarConnector-Android-App" },
        { label: "Admin panel source", url: "https://github.com/shabbarhusnain/Rozgar-Connector-Admin-panel-web-based" }
      ],
      featured: true
    },
    {
      id: 2,
      title: "Student Management Portal",
      subtitle: "University student records",
      description: "A Django web portal for administrators to manage students across departments and maintain academic records. It runs locally and does not require an internet connection.",
      contribution: "A solo project. I designed and implemented the portal using Django templates and HTML/CSS.",
      highlights: [
        "Add, update, and remove student records and organize students by department.",
        "Record academic results and apply semester progression rules in Python.",
        "Promote students only when their grades meet the required criteria."
      ],
      tech: ["Python", "Django", "Django Templates", "HTML", "CSS"],
      codeLinks: [
        { label: "Source code", url: "https://github.com/shabbarhusnain/IIS_portal" }
      ],
      featured: true
    },
    {
      id: 3,
      title: "TaskFlow",
      subtitle: "Full-stack project and task management",
      description: "A workspace-based app for managing projects, assigned tasks, due dates, and comments, with a Django REST Framework API and React frontend.",
      contribution: "AI-assisted project. I defined the requirements and architecture, reviewed the generated implementation, and ran the backend and frontend tests.",
      highlights: [
        "JWT authentication and workspace membership.",
        "Workspace-scoped projects, tasks, assignments, due dates, and comments.",
        "Dashboard summaries and automated API and frontend checks."
      ],
      tech: ["Python", "Django REST Framework", "React", "JWT", "PostgreSQL"],
      codeLinks: [
        { label: "Source code", url: "https://github.com/shabbarhusnain/TaskFlow" }
      ],
      featured: true
    },
    {
      id: 4,
      title: "Code Agent",
      subtitle: "AI-assisted Python desktop application",
      description: "A Tkinter desktop tool that turns Markdown architecture documents and PlantUML diagrams into project code through the DeepSeek API.",
      highlights: [
        "Preprocesses architecture notes into structured input for code generation.",
        "Uses workspace-scoped file tools and pauses for user actions when needed.",
        "Checks generated deliverables, runs Python or Node.js tests, and can repair failures before reporting completion.",
        "Includes a local-only output verification flow and Windows executable packaging."
      ],
      tech: ["Python", "Tkinter", "DeepSeek API", "PlantUML", "pytest"],
      codeLinks: [
        { label: "Source code", url: "https://github.com/shabbarhusnain/code-agent" }
      ],
      featured: true
    }
  ],
  
  education: [
    {
      degree: "BS Software Engineering",
      institution: "Government College University Faisalabad",
      location: "Punjab, Pakistan",
      period: "2022 - 2026",
      highlights: [],
      gpa: "3.32/4.0"
    },
    {
      degree: "ICS, Computer Science",
      institution: "Pearls International College, Bhawana",
      location: "Punjab, Pakistan",
      period: "Apr 2019 - May 2021", // Assuming from LinkedIn
      highlights: []
    }
  ],
  
  certifications: [
    {
      title: "Introduction to Data Analysis Using Python",
      issuer: "Google (Coursera)",
      date: "Feb 2026",
      credential: "VFLTLNRORN12",
      url: "https://www.coursera.org/account/accomplishments/certificate/VFLTLNRORN12"
    },
    {
      title: "Foundations of Data Science",
      issuer: "Google (Coursera)",
      date: "Feb 2026",
      credential: "NL96VA263JXY",
      url: "https://www.coursera.org/account/accomplishments/certificate/NL96VA263JXY"
    },
    {
      title: "Foundations of Cybersecurity",
      issuer: "Google (Coursera)",
      date: "Jan 2026",
      credential: "DK75R4DZKDFL",
      url: "https://www.coursera.org/account/accomplishments/certificate/DK75R4DZKDFL"
    },
    {
      title: "Hello, Python!",
      issuer: "Google (Coursera)",
      date: "Jan 2026",
      credential: "RJGXW0EZWF0L",
      url: "https://www.coursera.org/account/accomplishments/certificate/RJGXW0EZWF0L"
    },
    {
      title: "Advanced Python for AI/ML",
      issuer: "Parker Russell AJS CA",
      date: "2025", // From resume
      credential: ""
    }
  ],

  services: [],
  
  languages: [
    { name: "Urdu", proficiency: "Native" },
    { name: "English", proficiency: "Professional Working Proficiency" }
  ],
};
