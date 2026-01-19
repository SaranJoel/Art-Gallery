# 🎨 Art Gallery

A modern, responsive digital art gallery web application built with React and Vite. This application allows users to browse a curated collection of digital artworks and provides administrators with a comprehensive management system for artists and artworks.

![React](https://img.shields.io/badge/React-19.1.1-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.7-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.18-06B6D4?logo=tailwindcss)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Project](#-running-the-project)
- [Project Structure](#-project-structure)
- [Admin Login](#-admin-login)
- [Available Scripts](#-available-scripts)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### Public Features
- **Art Gallery** - Browse a beautiful collection of digital artworks
- **Category Filtering** - Filter artworks by categories (Abstract, Digital, Space, Nature)
- **Artwork Details** - View detailed information about each artwork including artist, dimensions, medium, and pricing
- **About Page** - Learn about the gallery's mission and vision
- **Contact Page** - Get in touch with the gallery

### Admin Features (Login Required)
- **Artist Management** - Add, edit, and delete artist profiles
- **Artwork Management** - Full CRUD operations for artworks
- **Dashboard Views** - Dedicated management interfaces for artists and artworks

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Frontend UI library |
| **Vite** | Build tool and development server |
| **TailwindCSS** | Utility-first CSS framework |
| **PostCSS** | CSS processing |
| **ESLint** | Code linting and quality |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed on your computer:

### 1. Node.js (Required)
Node.js is a JavaScript runtime that allows you to run JavaScript on your computer.

- **Download**: Visit [https://nodejs.org/](https://nodejs.org/)
- **Recommended Version**: LTS (Long Term Support) version
- **Verify Installation**: Open a terminal/command prompt and run:
  ```bash
  node --version
  ```
  You should see a version number like `v18.x.x` or higher.

### 2. npm (Comes with Node.js)
npm (Node Package Manager) is used to install project dependencies.

- **Verify Installation**:
  ```bash
  npm --version
  ```
  You should see a version number like `9.x.x` or higher.

---

## 🚀 Installation

Follow these steps to set up the project on your local machine:

### Step 1: Open Terminal/Command Prompt
- **Windows**: Press `Win + R`, type `cmd`, and press Enter. Or use PowerShell.
- **Mac**: Press `Cmd + Space`, type `Terminal`, and press Enter.
- **Linux**: Press `Ctrl + Alt + T`.

### Step 2: Navigate to the Project Directory
Use the `cd` command to navigate to the project folder:

```bash
cd path/to/art-gallery
```

For example:
```bash
cd C:\Users\joeld\Downloads\week 7 (1)\week 7\art-gallery
```

### Step 3: Install Dependencies
Run the following command to install all required packages:

```bash
npm install
```

This command will:
- Read the `package.json` file
- Download all required dependencies
- Create a `node_modules` folder with all the packages

> ⏱️ **Note**: This may take 1-3 minutes depending on your internet connection.

You should see output similar to:
```
added XXX packages in Xs
```

---

## ▶️ Running the Project

### Development Mode (Recommended for Local Testing)

Start the development server with hot-reload:

```bash
npm run dev
```

**What happens:**
1. Vite starts a local development server
2. Your terminal will display the local URL (usually `http://localhost:5173`)
3. Open this URL in your web browser
4. Any changes you make to the code will automatically refresh in the browser

**Expected Output:**
```
  VITE v7.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
  ➜  press h + enter to show help
```

### Stopping the Server
Press `Ctrl + C` in the terminal to stop the development server.

---

## 📁 Project Structure

```
art-gallery/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and media files
│   ├── components/        # React components
│   │   ├── Header.jsx     # Navigation header
│   │   ├── Hero.jsx       # Hero banner section
│   │   ├── ArtGallery.jsx # Main gallery display
│   │   ├── ArtCard.jsx    # Individual artwork card
│   │   ├── ArtistManagement.jsx   # Admin: Artist CRUD
│   │   ├── ArtworkManagement.jsx  # Admin: Artwork CRUD
│   │   ├── LoginModal.jsx # Login popup
│   │   ├── About.jsx      # About page
│   │   ├── Contact.jsx    # Contact page
│   │   └── Footer.jsx     # Footer component
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── index.html             # HTML entry point
├── package.json           # Project dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # TailwindCSS configuration
├── postcss.config.js      # PostCSS configuration
└── eslint.config.js       # ESLint configuration
```

---

## 🔐 Admin Login

To access the admin features (Artist and Artwork Management), use the following credentials:

| Field | Value |
|-------|-------|
| **Username** | `admin` |
| **Password** | `password` |

### How to Login:
1. Click the **"Admin Login"** button in the header
2. Enter the credentials above
3. Once logged in, you'll see additional menu options for managing artists and artworks

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install all project dependencies |
| `npm run dev` | Start the development server with hot-reload |
| `npm run build` | Build the project for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |

### Production Build

To create an optimized production build:

```bash
npm run build
```

This creates a `dist/` folder with optimized, minified files ready for deployment.

To preview the production build locally:

```bash
npm run preview
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. "'vite' is not recognized as a command"
**Solution**: The dependencies are not installed properly. Run:
```bash
npm install
```

#### 2. "npm is not recognized"
**Solution**: Node.js is not installed or not in your PATH. Download and install Node.js from [https://nodejs.org/](https://nodejs.org/).

#### 3. Port 5173 is already in use
**Solution**: Either stop the other process using that port, or Vite will automatically use another port (5174, 5175, etc.).

#### 4. Changes not reflecting in browser
**Solution**: 
- Make sure the dev server is running
- Try a hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- Check the terminal for any error messages

#### 5. Installation fails with permission errors
**Solution (Windows)**: Run Command Prompt as Administrator
**Solution (Mac/Linux)**: Use `sudo npm install` (not recommended long-term; consider fixing npm permissions)

#### 6. Module not found errors
**Solution**: Delete `node_modules` folder and `package-lock.json`, then reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```
On Windows (Command Prompt):
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

## 📄 License

This project is private and intended for educational purposes.

---

## 👤 Author

Built with ❤️ using React and Vite.
