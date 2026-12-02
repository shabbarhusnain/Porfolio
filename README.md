# Shabbar Husnain — Software Engineer Portfolio
https://shabbarportfolio.web.app/
This repository contains the source for my responsive software engineering portfolio. It presents selected projects, technical skills, education, and contact links as a lightweight React single-page application hosted as a static site.

## ✨ Key Features

- **Responsive, minimal design**: A calm, readable layout for desktop and mobile.
- **Native scrolling**: Uses browser scrolling rather than a JavaScript smooth-scroll loop.
- **Dynamic Content**: All portfolio data (personal info, skills, projects, etc.) is managed from a central `mock.js` file, making updates easy.
- **Project case studies**: Highlights each project's scope, contribution, technologies, and available code or demo links.
- **Static deployment**: Built with Vite and hosted on Firebase Hosting.

##  Tech Stack

### Frontend

- **React.js**: A powerful JavaScript library for building user interfaces.
- **Vite**: A next-generation frontend tooling for fast development and optimized builds.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **Lucide React**: A comprehensive and beautiful icon library.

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
    Open http://localhost:5173 to view the portfolio in your browser.
    The page will automatically reload if you make any changes to the source files.

7.  **for redeploy:** on firebase.
    ```bash
    npx firebase-tools deploy 
    ```
##  How to Update Your Portfolio

All the content on the website (your bio, skills, projects, etc.) is managed from a single file.

- **File Location**: `/app/frontend/src/data/mock.js`

Simply edit this file to update your information. To add a new project image, place the image in the `/app/frontend/public/projects/` directory and reference its path in the `mock.js` file.

---

*This README was generated with the assistance of Gemini Code Assist.*# personal-portfolio
