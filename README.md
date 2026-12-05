# Developer Portfolio & Coding Journal

A personal developer portfolio and coding journal designed to showcase my software development projects, document my learning journey, and share my technical knowledge and experiences.

## Project Overview

This application serves as a centralized platform for my professional portfolio, personal projects, and development journal. The goal is to document my growth as a software developer while building a modern, maintainable, and scalable web application.

## Project Status

🚧 Currently in active development.

The project is being developed incrementally using GitHub Issues, Milestones, and GitHub Projects to manage development progress and feature implementation.

## Planned Features

- Professional developer portfolio
- Project showcase with detailed project pages
- Coding journal and development updates
- Technical articles and lessons learned
- Automated coding journal updates
- Responsive, mobile-friendly design
- Search and filtering capabilities
- Dark and light mode
- SEO optimization

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| ESLint | Code quality |
| Git & GitHub | Version control |
| GitHub Projects | Project management |

## Project Structure

```text
developer-portfolio/
├── public/             # Static assets
├── src/
│   ├── app/            # Application routes and layouts
│   ├── components/     # Shared and reusable components
│   ├── features/       # Feature-specific components and logic
│   ├── lib/            # Shared utilities
│   ├── types/          # TypeScript type definitions
│   └── data/           # Static application data
├── docs/               # Project documentation
├── package.json
├── tsconfig.json
└── next.config.ts
```

## Path Aliases

The project uses TypeScript path aliases to simplify imports and improve code readability.

The `@/` alias points to the `src/` directory.

Example:

```tsx
import Header from "@/components/layout/Header";
```

## Getting Started

### Prerequisites

- Node.js compatible with the project's Next.js version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/dchance1/developer-portfolio.git
```

Navigate to the project directory:

```bash
cd developer-portfolio
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Development Workflow

Development follows a feature-based Git workflow:

1. Create a GitHub issue for the task or feature.
2. Create a dedicated branch.
3. Implement the changes.
4. Verify code quality, types, and build functionality.
5. Open a pull request targeting `main`.
6. Review and merge the changes.
7. Close the associated issue.

## Project Management

Development progress is tracked using GitHub Issues and Milestones.

- [GitHub Issues](https://github.com/dchance1/developer-portfolio/issues)
- [Project Milestones](https://github.com/dchance1/developer-portfolio/milestones)

## Project Goals

Beyond building a professional portfolio, this project is an opportunity to:

- Strengthen my Next.js and TypeScript skills.
- Practice scalable application architecture.
- Implement professional software development workflows.
- Explore development automation.
- Document my progress as a software developer.

## Author

**Darren Chance**

Software Developer

[GitHub Profile](https://github.com/dchance1)
