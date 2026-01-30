# Professional Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Vite. Featuring a beautiful UI with gradient designs, smooth animations, and professional components.

## Features

- ✨ Modern and responsive design
- 🎨 Beautiful gradient UI with smooth animations
- 📱 Mobile-first approach
- 🌙 Dark/Light theme toggle
- ⚡ Built with Vite for fast development and builds
- 📝 Fully typed with TypeScript
- 🎯 Sections: Hero, About, Projects, Skills, Contact
- 📧 Contact form with form validation

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
src/
├── components/
│   ├── About.tsx
│   ├── About.css
│   ├── Contact.tsx
│   ├── Contact.css
│   ├── Footer.tsx
│   ├── Footer.css
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Hero.css
│   ├── Projects.tsx
│   ├── Projects.css
│   ├── Skills.tsx
│   └── Skills.css
├── App.tsx
├── App.css
└── main.tsx
```

## Customization

### Update Personal Information

Edit the following files to add your information:

- **Contact.tsx** - Add your email, LinkedIn, GitHub, and Twitter links
- **Projects.tsx** - Add your actual projects
- **Skills.tsx** - Update your technical skills
- **About.tsx** - Update your bio and stats
- **Footer.tsx** - Update the footer information

### Styling

The portfolio uses CSS with a modern gradient color scheme. To customize:

- Colors: Update the hex values (default: #667eea and #764ba2)
- Typography: Modify font sizes in `App.css`
- Layout: Adjust grid templates and spacing in component CSS files

## Color Scheme

- Primary Gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Background: Dark theme by default
- Accent: Purple/Blue tones

## License

This project is open source and available under the MIT License.
