# Project Structure Guide

This document outlines the recommended project structure for building components from Figma designs.

## Directory Structure

```
project-oscar/
├── src/
│   ├── components/              # All React components
│   │   ├── common/             # Shared/reusable components (Button, Input, etc.)
│   │   ├── layout/             # Layout components (Header, Sidebar, etc.)
│   │   ├── ui/                 # UI-specific components from Figma
│   │   │   ├── SideMenuUserCard/
│   │   │   │   ├── SideMenuUserCard.tsx
│   │   │   │   ├── SideMenuUserCard.module.css (optional)
│   │   │   │   ├── SideMenuUserCard.test.tsx (optional)
│   │   │   │   ├── index.ts
│   │   │   │   └── README.md
│   │   │   ├── AnotherComponent/
│   │   │   └── ...
│   │   └── index.ts            # Barrel export for all components
│   │
│   ├── types/                  # TypeScript type definitions
│   │   ├── common.ts           # Shared types
│   │   ├── components.ts       # Component-specific types
│   │   └── index.ts
│   │
│   ├── utils/                  # Utility functions
│   │   ├── helpers.ts
│   │   ├── formatters.ts
│   │   └── index.ts
│   │
│   ├── constants/              # Constants and configuration
│   │   ├── colors.ts           # Color palette from Figma
│   │   ├── spacing.ts          # Spacing scale
│   │   └── index.ts
│   │
│   ├── assets/                 # Static assets
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── index.ts
│   │
│   ├── styles/                 # Global styles
│   │   ├── globals.css
│   │   └── tailwind.config.js
│   │
│   └── examples/               # Component examples/stories
│       ├── SideMenuUserCard.examples.tsx
│       └── ...
│
├── docs/                       # Documentation
│   ├── components/             # Component-specific docs
│   └── design-system.md        # Design system documentation
│
├── tests/                      # Test files (if separate)
│
└── package.json
```

## Organization Principles

### 1. Component Organization
- **One component per folder**: Each component gets its own directory
- **Self-contained**: Component, styles, tests, and docs live together
- **Barrel exports**: Use `index.ts` for clean imports

### 2. Categorization
- **common/**: Reusable building blocks (Button, Input, Card)
- **layout/**: Page structure components (Header, Footer, Sidebar)
- **ui/**: Specific UI components from Figma designs

### 3. Naming Conventions
- **Components**: PascalCase (e.g., `SideMenuUserCard.tsx`)
- **Files**: Match component name
- **Folders**: Match component name
- **Types**: PascalCase with descriptive names

### 4. File Structure Per Component

```
ComponentName/
├── ComponentName.tsx          # Main component
├── ComponentName.module.css   # Component-specific styles (if needed)
├── ComponentName.test.tsx     # Unit tests
├── ComponentName.stories.tsx  # Storybook stories (optional)
├── index.ts                   # Export
└── README.md                  # Component documentation
```

## Benefits

1. **Scalability**: Easy to add new components without clutter
2. **Maintainability**: Everything related to a component is in one place
3. **Discoverability**: Clear structure makes it easy to find components
4. **Reusability**: Shared components and utilities are easily accessible
5. **Type Safety**: Centralized types prevent duplication

## Workflow

1. **Copy from Figma** → Create new folder in appropriate category
2. **Create component** → Follow the component template
3. **Add types** → Define in `types/` if shared, or component folder if specific
4. **Document** → Add README with usage examples
5. **Export** → Add to barrel export in `components/index.ts`

