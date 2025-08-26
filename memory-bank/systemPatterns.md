# System Patterns & Architecture

## Architecture Overview
This portfolio uses a component-based architecture built on Next.js 15 with the App Router, providing:
- Server and client components for optimal performance
- File-based routing for intuitive navigation
- Built-in optimization features (Image, Font, Script)

## Component Structure
```
src/
├── components/
│   ├── ui/           # Reusable UI components (buttons, cards, etc.)
│   ├── layout/       # Layout components (header, footer, nav)
│   ├── sections/     # Page sections (hero, about, projects, etc.)
│   └── animations/   # Animation wrappers and utilities
├── app/              # Next.js app router pages
├── styles/           # Global styles and Tailwind config
└── lib/              # Utility functions and configurations
```

## Design Patterns
- **Atomic Design**: Components built from small, reusable atoms
- **Composition over Inheritance**: Flexible component composition
- **Separation of Concerns**: Clear separation between UI, logic, and data
- **Responsive First**: Mobile-first responsive design approach

## State Management
- **Local State**: React useState for component-level state
- **Global State**: React Context for theme and navigation state
- **Server State**: Next.js server components for static content

## Styling Approach
- **Utility-First**: Tailwind CSS for rapid development
- **Component Variants**: Class Variance Authority for component variations
- **Design Tokens**: Consistent spacing, colors, and typography
- **Dark Mode**: CSS custom properties for theme switching

## Performance Patterns
- **Server Components**: Default to server components for better performance
- **Image Optimization**: Next.js Image component for automatic optimization
- **Code Splitting**: Automatic code splitting with Next.js
- **Static Generation**: Static generation for content that doesn't change often

## Accessibility
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader**: ARIA labels and descriptions where needed
- **Color Contrast**: WCAG AA compliant color ratios
