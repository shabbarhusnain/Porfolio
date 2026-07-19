# AI Agent Project Context: Personal Portfolio Website

## 1. Project Overview

- **Project Name**: Shabbar Husnain's Personal Portfolio.
- **Objective**: To create a professional, modern, and high-performance personal portfolio website to showcase skills, projects, and services to potential clients and employers, with a strong focus on Data Analysis and Python Development.
- **Current State**: The project is a **static single-page application (SPA)** built with React. It was initially planned as a full-stack application but has been simplified to a static site for ease of deployment and maintenance. **All backend-related code has been removed.**
- **Key Characteristics**:
    - Fully responsive, dark-themed, modern UI with professional animations.
    - All content is managed from a single JavaScript file, acting as a local database.
    - Optimized for performance and fast loading times.
    - Includes basic content protection (disables right-click and text selection).

## 2. Core Technology Stack (Frontend Only)

- **Framework**: **React.js** (using Vite for tooling).
- **Styling**: **Tailwind CSS** for utility-first styling.
- **Animations**: **Framer Motion** for all UI animations and transitions.
- **Icons**: **Lucide React** for SVG icons.
- **Language**: JavaScript with JSX (`.jsx` files).

## 3. Project Structure & Key Files

The entire application code resides within the `/app/frontend/` directory.

-   **/app/frontend/public/**: This folder is for static assets.
    -   `profile.png`: The main profile picture displayed in the Hero section.
    -   `/projects/`: Contains images for the project cards.
    -   `Shabbar_Husnain_Resume.pdf`: The resume file for the download button (currently deactivated).

-   **/app/frontend/src/**: This is the main source code folder.
    -   **`main.jsx`**: The entry point of the React application.
    -   **`App.jsx`**: The root component that sets up routing and layout.
    -   **`/components/`**: Contains all the reusable React components that make up the UI.
        -   `Hero.jsx`: The top section with the profile picture and main heading.
        -   `About.jsx`: Displays the bio, skills, services, education, and certifications.
        -   `Projects.jsx`: Displays the project cards in a grid.
        -   `Contact.jsx`: The contact information section.
    -   **`/data/`**: This is the most important folder for content management.
        -   **`mock.js`**: **This file is the single source of truth for all content on the website.** Any changes to text, projects, skills, etc., must be made here.

## 4. How to Update Website Content

To make any changes to the portfolio, you only need to edit one file: `/app/frontend/src/data/mock.js`.

-   **To change personal info (name, title, bio):** Edit the `personal` object.
-   **To add/remove a skill:** Edit the `skills` object.
-   **To add a new project:** Add a new object to the `projects` array. Place the project image in `/app/frontend/public/` and reference its path (e.g., `/image-name.jpeg`).
-   **To update services:** Edit the `services` array. The `icon` property must match an icon name from the `lucide-react` library.

## 5. Local Development Setup

1.  Navigate to the frontend directory:
    ```bash
    cd app/frontend
    ```
2.  Install dependencies (only needed once):
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    The site will be available at `http://localhost:5173`.

## 6. Deployment

- **Platform**: The project is designed to be deployed as a **static site** on platforms like Netlify, Vercel, or GitHub Pages.
- **Build Command**: `npm run build`
- **Publish Directory**: `app/frontend/dist`

## 7. Important Notes for AI

- The project is **100% static**. Do not suggest any backend (Python, FastAPI, database) related changes.
- All content modifications must be done in `/app/frontend/src/data/mock.js`.
- All UI and layout changes are done in the respective `.jsx` files inside `/app/frontend/src/components/`.
- The file extension for components containing HTML-like syntax is `.jsx`.

---
*This context file ensures that any AI assistant can quickly understand the project's architecture and assist effectively.*