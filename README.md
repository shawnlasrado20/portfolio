# Portfolio Website

A modern, minimal portfolio website positioning **Shawn Lasrado** as a GenAI + Agentic AI Engineer. Built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Hero Section**: Clear positioning as GenAI + Agentic AI Engineer
- **About Section**: Focused bio emphasizing agent-first thinking and workflow architecture
- **Projects Section**: 
  - Auto-categorized projects from GitHub (GenAI/ML, AI Products, Supporting Web)
  - Featured Swipify project (WIP) with detailed case study
  - Project detail views with structured case-study format
- **Skills Section**: Grouped by AI & Agents, ML/Data, and Engineering
- **GitHub Integration**: Fetches and categorizes public repositories automatically
- **Responsive Design**: Mobile-first, works on all devices
- **Smooth Animations**: Subtle Framer Motion animations throughout

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **GitHub API** - Project data fetching

## Getting Started

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── projects.js          # Static project data (Swipify)
│   ├── utils/
│   │   └── github.js            # GitHub API integration
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Customization

### Update Personal Information

1. **Name & Bio**: Edit `src/components/About.jsx`
2. **Hero Section**: Edit `src/components/Hero.jsx`
3. **Contact Links**: Edit `src/components/Contact.jsx` (update email and GitHub links)
4. **GitHub Username**: Update `GITHUB_USERNAME` in `src/utils/github.js`

### Add/Edit Projects

1. **Static Projects**: Edit `src/data/projects.js` to add featured projects like Swipify
2. **GitHub Projects**: Projects are automatically fetched from your GitHub profile
3. **Project Categories**: Customize categorization logic in `src/utils/github.js` → `categorizeRepo()`

### Styling

- **Colors**: Edit `tailwind.config.js` to customize the color scheme
- **Typography**: Font is set to Inter (Google Fonts) in `src/index.css`
- **Components**: Each component uses Tailwind classes for styling

## GitHub API Integration

The portfolio automatically fetches your public repositories from GitHub and categorizes them:

- **GenAI/ML**: Repos with AI, ML, LLM, LangChain keywords
- **AI Products**: Repos that combine AI keywords with product/app keywords
- **Web Engineering**: Repos with web/frontend keywords
- **Other**: Everything else

The categorization uses:
- Repository name
- Description
- Topics
- README content (when available)

## Design Principles

- **Editorial & Minimal**: Clean, whitespace-heavy design
- **Strong Typography**: Inter font with clear hierarchy
- **Subtle Animations**: Framer Motion for smooth interactions
- **No Flashy Elements**: Professional, confident aesthetic
- **Mobile-First**: Responsive design that works on all devices

## License

This project is private and proprietary.

## Contact

- **GitHub**: [@shawnlasrado20](https://github.com/shawnlasrado20)
- **Email**: Update in `src/components/Contact.jsx`
