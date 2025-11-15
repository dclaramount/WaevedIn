# Project Oscar - Figma Component Library

A production-ready React component library built from Figma designs.

## 📁 Project Structure

```
project-oscar/
├── src/
│   ├── components/          # All React components
│   │   ├── common/          # Shared/reusable components
│   │   ├── layout/          # Layout components
│   │   └── ui/              # UI components from Figma
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   ├── constants/           # Constants (colors, spacing, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── styles/              # Global styles and Tailwind config
│   ├── assets/              # Static assets (images, icons, fonts)
│   └── examples/            # Component usage examples
├── docs/                    # Documentation
└── PROJECT_STRUCTURE.md      # Detailed structure guide
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- React 18+
- TypeScript
- Tailwind CSS

### Installation

```bash
# Install dependencies
npm install

# Install Tailwind CSS (if not already installed)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Usage

```tsx
import { SideMenuUserCard } from '@/components/ui/SideMenuUserCard';

function App() {
  return (
    <SideMenuUserCard
      name="John Doe"
      email="john@example.com"
    />
  );
}
```

## 📦 Components

### UI Components (from Figma)
- **SideMenuUserCard** - User card component for side menus

### Common Components
- **Button** - Reusable button component (placeholder)
- **Input** - Reusable input component (placeholder)

### Layout Components
- **Header** - Page header component (placeholder)
- **Sidebar** - Side navigation component (placeholder)

## 🎨 Design System

Design tokens and constants are organized in `src/constants/`:
- **Colors**: Color palette from Figma (`colors.ts`)
- **Spacing**: Spacing scale from Figma (`spacing.ts`)

See `docs/design-system.md` for complete documentation.

## 📝 Adding New Components from Figma

1. **Create component folder** in `src/components/ui/ComponentName/`
2. **Create component file** `ComponentName.tsx`
3. **Add barrel export** in `ComponentName/index.ts`
4. **Extract design tokens** to `src/constants/` if needed
5. **Add examples** in `src/examples/ComponentName.examples.tsx`
6. **Document** in `ComponentName/README.md`
7. **Export** in `src/components/ui/index.ts`

## 🛠️ Development

### Project Organization

- Each component lives in its own folder
- Components are self-contained (component, styles, tests, docs)
- Shared utilities and types are in dedicated folders
- Examples demonstrate component usage

### File Naming

- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Types: `camelCase.ts`
- Constants: `camelCase.ts`

## 📚 Documentation

- **PROJECT_STRUCTURE.md** - Detailed project organization guide
- **docs/design-system.md** - Design system documentation
- **Component READMEs** - Individual component documentation

## 🧪 Testing

(Add testing setup instructions here)

## 📄 License

(Add license information here)
