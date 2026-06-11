# Daisy Music Group

A modern music distribution platform landing page built with React, TypeScript, and Tailwind CSS.

## 📋 Overview

Daisy Music Group is a professional music distribution service platform. This repository contains the frontend client application that showcases the platform's features, pricing, and services to potential customers.

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + CSS Modules
- **UI Components**: shadcn/ui (Radix UI based)
- **State Management**: TanStack React Query
- **Routing**: React Router
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod (validation)
- **Testing**: Vitest + Playwright
- **Package Manager**: Bun
- **Code Quality**: ESLint

## 📂 Project Structure

```
client/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── ui/             # shadcn/ui primitive components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── HeroSection.tsx # Hero/banner section
│   │   ├── DistributionSection.tsx
│   │   ├── PricingSection.tsx
│   │   ├── Footer.tsx      # Footer
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Home page
│   │   └── NotFound.tsx    # 404 page
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── test/               # Test files
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── playwright.config.ts    # Playwright testing config
└── package.json            # Project dependencies
```

## 🚀 Getting Started

### Prerequisites

- **Bun** (v1.0+) - Modern JavaScript runtime and package manager
  - Install from [bun.sh](https://bun.sh)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd client
```

2. **Install dependencies**
```bash
bun install
```

3. **Start the development server**
```bash
bun run dev
```

The application will be available at `http://localhost:8080`

## 📝 Available Scripts

### Development
```bash
# Start development server with hot reload
bun run dev

# Preview production build locally
bun run preview
```

### Building
```bash
# Build for production
bun run build

# Build for development mode
bun run build:dev
```

### Code Quality
```bash
# Run linting
bun run lint

# Fix linting issues
bun run lint -- --fix
```

### Testing
```bash
# Run tests once
bun run test

# Run tests in watch mode
bun run test:watch
```

## 🎨 Key Components

- **Header**: Navigation component with responsive menu
- **HeroSection**: Main banner with call-to-action
- **DistributionSection**: Showcases distribution features
- **WhyDaisySection**: Benefits and unique selling points
- **PlatformMarquee**: Scrolling platform logos/partners
- **PricingSection**: Pricing plans and tiers
- **CTASection**: Call-to-action section
- **Footer**: Site footer with links and info

## 🎯 Features

- 📱 Fully responsive design
- ⚡ Fast development with Vite
- 🎨 Beautiful UI with Tailwind CSS and shadcn/ui components
- 🔄 Modern state management with React Query
- ✨ Smooth animations with Framer Motion
- 🧪 Comprehensive testing with Vitest and Playwright
- ♿ Accessibility-first component design (Radix UI)
- 📦 Optimized production builds

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the project root if needed:

```bash
# Add any environment-specific variables here
```

### Tailwind CSS

Tailwind configuration is in `tailwind.config.ts`. Customize colors, fonts, and other design tokens here.

### TypeScript

TypeScript configuration files:
- `tsconfig.json` - Main TypeScript config
- `tsconfig.app.json` - App-specific config
- `tsconfig.node.json` - Node/build tools config

## 📦 Dependencies

Key dependencies include:
- **React**: UI library
- **React Router**: Client-side routing
- **TanStack React Query**: Server state management
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **React Hook Form**: Form state management
- **Date-fns**: Date utilities
- **Zod**: Schema validation

See `package.json` for complete list of dependencies.

## 🚀 Deployment

### Production Build

```bash
# Create optimized production build
bun run build
```

The build output will be in the `dist/` directory.

### Deployment Options

The built files can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 🧪 Testing

### Unit Tests

```bash
# Run all tests
bun run test

# Run tests in watch mode
bun run test:watch
```

Test files are located in `src/test/` directory.

### E2E Tests

Playwright configuration is available in `playwright.config.ts` for end-to-end testing.

## 📖 Development Guidelines

- Use TypeScript for type safety
- Follow ESLint rules for code consistency
- Use shadcn/ui components for UI consistency
- Keep components small and focused
- Use Tailwind CSS utilities for styling
- Add tests for new features
- Use React Router for navigation

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run linting: `bun run lint --fix`
4. Run tests: `bun run test`
5. Commit and push your changes
6. Create a pull request

## 📄 License

[Add your license information here]

## 📞 Contact

For questions about Daisy Music Group, visit [your website] or contact support.
