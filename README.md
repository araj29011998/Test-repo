# Abhishek Raj Permani - Portfolio Website

A modern, stylish, interactive single-page portfolio website built entirely with plain HTML, CSS, and JavaScript. No frameworks or build tools required.

## Features Included
- **Sticky Navbar** with smooth scrolling and active section highlighting.
- **Dark / Light Mode Toggle** (preferences stored in `localStorage`).
- **Hero Section** with an impressive, animated gradient background.
- **Scroll-Reveal Animations** using the standard Intersection Observer API.
- **Glassmorphism Design Elements** using backdrop filters and transparent backgrounds.
- **Interactive Structure** representing About, Skills, Experience, Projects (with fallback), and Contact sections.

## How to Set Up the Google Form Contact Link
To link the "Contact Me" button with your personal Google Form:
1. Open `script.js` in your code editor.
2. Search for the `GOOGLE_FORM_URL` variable (around line 73).
3. Replace the placeholder `"PASTE_GOOGLE_FORM_LINK_HERE"` with your actual Google Form link.
   *Example: `const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/.../viewform";`*
4. Save the file. The "Contact Me" button will now open your form in a new tab when clicked.

## How to Run Locally

You don't need `npm` or any complex backend. You can serve it simply by using one of the following methods:

**Method 1: Using Python**
If you have Python installed on your machine, open your terminal (Command Prompt/Terminal), navigate to the project directory, and run:
```bash
python -m http.server 8000
```
Then open your web browser and go to `http://localhost:8000`.

**Method 2: Using VS Code (Live Server)**
1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Open `index.html`.
4. Right-click anywhere in the code and select **Open with Live Server**, or click the "Go Live" button in the bottom right corner of the VS Code window.
5. Your default browser will automatically open the website.

**Method 3: Direct File Execution (Simplest)**
Simply double-click the `index.html` file to open it in your default web browser. Note: some advanced features or strict local security policies in browsers might behave differently without a server, but it generally works!
