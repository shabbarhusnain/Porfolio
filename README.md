# Full-Stack Developer Portfolio

This is the source code for my personal portfolio website, designed to showcase my skills and projects as a Data Analyst and Python Developer. It's a modern, fully responsive, and animated single-page application built with the MERN stack (MongoDB, Express, React, Node.js) in mind, but currently deployed as a static site for simplicity and performance.

## ✨ Key Features

- **Modern & Responsive Design**: A sleek, dark-themed UI that looks great on all devices, from mobile phones to desktops.
- **Stunning Animations**: Smooth, professional animations powered by `Framer Motion` to enhance user experience.
- **Dynamic Content**: All portfolio data (personal info, skills, projects, etc.) is managed from a central `mock.js` file, making updates easy.
- **Services Showcase**: A dedicated "What I Offer" section to highlight key services for potential clients and employers.
- **Content Protection**: Basic protection to deter casual content copying by disabling right-click and text selection.
- **Static & Performant**: Built with Vite for a fast, optimized, and SEO-friendly static build.

## 🚀 Tech Stack

### Frontend

- **React.js**: A powerful JavaScript library for building user interfaces.
- **Vite**: A next-generation frontend tooling for fast development and optimized builds.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **Framer Motion**: A production-ready motion library for creating beautiful animations.
- **Lucide React**: A comprehensive and beautiful icon library.

### Backend (Deactivated for Static Deployment)

- **FastAPI**: A modern, fast (high-performance) web framework for building APIs with Python.
- **MongoDB**: A NoSQL database for storing portfolio data and contact messages.
- **Pydantic**: Data validation and settings management using Python type annotations.

## 🛠️ Setup and Installation

To run this project locally, follow these steps:

### Prerequisites

- **Node.js** (v18 or later)
- **npm** (or yarn/pnpm)

### Local Development

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    cd portfolio-site
    ```

2.  **Navigate to the frontend directory:**
    ```bash
    cd app/frontend
    ```

3.  **Install dependencies:**
    This command will install all the necessary packages defined in `package.json`.
    ```bash
    npm install
    ```

4.  **Run the development server:**
    This will start the Vite development server, usually on `http://localhost:5173`.
    ```bash
    npm run dev
    ```

5.  **Open in browser:**
    Open http://localhost:5173 to view the portfolio in your browser. The page will automatically reload if you make any changes to the source files.

## ✏️ How to Update Your Portfolio

All the content on the website (your bio, skills, projects, etc.) is managed from a single file.

- **File Location**: `/app/frontend/src/data/mock.js`

Simply edit this file to update your information. To add a new project image, place the image in the `/app/frontend/public/projects/` directory and reference its path in the `mock.js` file.

## 🔒 Content Protection

This portfolio has basic features to discourage content theft:

- **Right-Click Disabled**: Prevents users from easily accessing the browser's context menu.
- **Text Selection Disabled**: Prevents users from highlighting and copying text.

**Disclaimer**: These measures do not provide foolproof security. A determined user can still access the source code or take screenshots. The goal is to deter casual plagiarism.

---

*This README was generated with the assistance of Gemini Code Assist.*# personal-portfolio
