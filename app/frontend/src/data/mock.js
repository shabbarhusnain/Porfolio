export const portfolioData = {
  personal: {
    name: "Shabbar Husnain",
    title: "Data Analyst | Python Developer | BI Specialist",
    tagline: "Transforming Raw Data into Actionable Business Insights",
    phone: "+92 344-1162115",
    email: "Shabbarhusnain123@gmail.com",
    location: "Chiniot, Punjab, Pakistan",
    linkedin: "https://linkedin.com/in/shabbar-dev",
    github: "https://github.com/shabbarhusnain",
    whatsapp: "https://wa.me/923441162115", // Make sure this is correct
    bio: "A results-driven Data Analyst and Python Developer specializing in transforming raw data into actionable business intelligence. My expertise lies in the complete data analysis lifecycle—from cleaning complex datasets to developing interactive dashboards and building custom Python applications. I am passionate about leveraging data and technology to solve real-world problems and create measurable value for businesses."
  },
  
  skills: {
    "Data Analysis & BI": ["SQL", "Pandas", "NumPy", "Power BI", "Tableau", "Excel (Advanced)", "EDA", "Data Visualization"],
    "Programming": ["Python", "JavaScript", "C++", "SQL", "Kotlin"],
    "Web & Mobile": ["React.js", "Vite", "FastAPI", "Android (Kotlin)", "MVVM"],
    "Databases": ["MySQL", "Firebase", "NoSQL"],
    "Tools & Technologies": ["MS Excel", "Power BI", "Google Colab", "VS Code", "PyCharm", "Jupyter Notebook", "Android Studio", "Git", "GitHub", "HuggingFace"]
  },
  
  projects: [
    {
      id: 1,
      title: "Rozgar Connector",
      subtitle: "Service Marketplace - Android Application",
      period: "Dec 2025 - Present",
      description: "A professional Android-based job marketplace connecting skilled/unskilled workers with employers across Pakistan. Comprehensive service marketplace with an Android application for users and a web-based admin panel.",
      image: "/image-2.jpeg", // Updated to use your image
      tech: ["Kotlin", "Firebase", "React", "Vite", "MVVM", "Cloud Firestore", "Model-view-viewmodel (MVVM)"],
      highlights: [
        "Built for scalability and maintainable code using Clean Architecture (MVVM).",
        "Integrated Firebase Phone Auth (OTP), Firestore (NoSQL), and Firebase Storage for secure document handling.",
        "Sophisticated role-based routing for Seekers and Providers with Admin-controlled verification status.",
        "Developed a data pipeline for user activity, enabling analysis of job posting trends and user engagement.",
        "Custom Province/District matching system (No-Maps approach) tailored for the local market."
      ],
      github: "https://github.com/shabbarhusnain/RozgarConnector-Android-App",
      featured: true
    },
    {
      id: 2,
      title: "M3GEN",
      subtitle: "Intelligent Chatbot",
      period: "July 2025 - Aug 2025", // Assuming from resume
      description: "Built an intelligent assistant capable of understanding documents, answering complex queries, and performing tasks.",
      image: "/projects/m3gen.png", // Placeholder, you can add an image
      tech: ["Python", "FastAPI", "React", "Tailwind CSS", "NLP"],
      highlights: [
        "Document understanding and processing capabilities",
        "Complex query handling with context awareness",
        "Task automation features"
      ],
      github: "https://github.com/shabbarhusnain",
      featured: true
    },
    {
      id: 3,
      title: "Friend",
      subtitle: "Memory-based AI Chatbot",
      period: "Oct 2025 - Nov 2025", // Assuming from resume
      description: "Developed a personalized conversational chatbot with customizable personas and long-term memory capabilities.",
      image: "/projects/friend-chatbot.png", // Placeholder, you can add an image
      tech: ["Python", "React", "Vite", "Dolphin Llama 3", "Web Application Development"],
      highlights: [
        "Customizable AI personas",
        "Long-term memory capabilities for context retention",
        "Offline AI model (Dolphin Llama 3)",
        "Personalized conversational experience",
        "Problem Solving"
      ],
      github: "https://github.com/shabbarhusnain",
      featured: false
    },
    {
      id: 4,
      title: "AI Voice Terminal based Assistant",
      subtitle: "MacBook Voice Assistant",
      period: "Aug 2025 - Sep 2025", // Assuming from resume
      description: "Developed a MacBook voice assistant that can perform tasks using voice commands.",
      image: "/image-3.jpeg", // Updated to use your image
      tech: ["Python", "Speech Recognition", "NLP"],
      highlights: [
        "Voice command processing",
        "Task automation through voice",
        "MacBook system integration"
      ],
      github: "https://github.com/shabbarhusnain",
      featured: false
    }
  ],
  
  education: [
    {
      degree: "Government College University Faisalabad",
      institution: "Government College University Faisalabad",
      location: "Punjab, Pakistan",
      period: "2022 - Present",
      highlights: ["Data Analysis, Machine learning models, app development"],
      gpa: "Final Year Project: 103/120"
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
  
  achievements: [
    "Successfully completed Final Year Project - Rozgar Connector. Obtained: 103/120",
    "Delivered actionable insights from diverse Kaggle datasets, demonstrating strong analytical and problem-solving skills.",
    "Consistently recognized for developing robust, data-driven applications and solutions.",
    "Active contributor to open-source projects on GitHub, focusing on data analysis and automation scripts."
  ],

  services: [
    { title: "BI Dashboards", description: "Creating dynamic and insightful dashboards using Power BI and Tableau to track KPIs and reveal business trends.", icon: "LayoutDashboard" },
    { title: "Exploratory Data Analysis (EDA)", description: "Uncovering hidden patterns and trends in your data to inform business strategy.", icon: "Search" },
    { title: "Data Cleaning & Preprocessing", description: "Transforming raw, messy data into clean, structured, and analysis-ready datasets.", icon: "Wand" },
    { title: "Python Development", description: "Developing custom Python applications, APIs (using FastAPI), and scripts to solve unique business challenges.", icon: "Code" },
    { title: "SQL & Database Management", description: "Writing complex queries and managing databases to efficiently retrieve and manipulate critical business data.", icon: "Database" },
    { title: "Process Automation", description: "Building custom Python scripts to automate repetitive data tasks, saving time and reducing errors.", icon: "Wand" }
  ],
  
  languages: [
    { name: "Urdu", proficiency: "Native" },
    { name: "English", proficiency: "Professional Working Proficiency" }
  ],
  
  stats: {
    experience: "2+ Years",
    projects: "10+",
    certifications: "5+",
    contributions: "43"
  }
};
