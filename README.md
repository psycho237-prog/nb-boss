# NB BOSS | Professional Strategic Solutions

NB BOSS is a premier strategic solutions provider dedicated to helping enterprises navigate the complexities of the modern business world. This repository contains the landing page and the integrated web management portal.

## 🚀 Features

### 🌐 Landing Page & Mock CMS
- **Professional Design**: A modern, responsive landing page built with HTML5, CSS3, and Vanilla JavaScript.
- **Integrated Mock CMS**: Switch to "Edit Mode" to modify site content directly in the browser (persists in localStorage).
- **Interactive Elements**: Mobile-responsive navigation, smooth scroll, and contact form validation.

### 🛠️ Web Portal (Admin & Gatekeeper)
- **Next.js 15 Application**: A powerful web portal located in the `/web` directory.
- **Admin Dashboard**: Secure management interface for advanced business logic.
- **Gatekeeper System**: Integrated security gate to control access to sensitive areas.
- **Modern Tech Stack**: React 19, Tailwind CSS 4, and TypeScript for a robust developer experience.

## 📂 Project Structure

```text
.
├── index.html        # Landing page
├── style.css         # Styling for landing page
├── main.js           # Core logic & Mock CMS implementation
├── web/              # Next.js 15 Web application
│   ├── src/          # Source code for the web app
│   ├── public/       # Static assets
│   └── package.json  # Web app dependencies
└── README.md         # Project documentation
```

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (Recommended: Latest LTS)
- A modern web browser

### Running the Landing Page
Simply open the `index.html` file in your preferred web browser. To use the CMS features:
1. Click **"Switch to Edit Mode"** at the bottom of the screen.
2. Click on text or images to edit.
3. Your changes are saved to your browser's local storage.

### Running the Web Portal
1. Navigate to the `web` directory:
   ```bash
   cd web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 License

&copy; 2026 Grégoire Legrand. All rights reserved.
