# Design System Documentation

This document outlines the design system extracted from Figma.

## Color Palette

See `src/constants/colors.ts` for the complete color palette.

### Primary Colors
- Main Purple: `#8A38F5` (used in SideMenuUserCard border)

## Spacing Scale

See `src/constants/spacing.ts` for the complete spacing scale.

### Common Spacing Values
- Card Padding: `20px`
- Card Gap: `20px`

## Typography

(Add typography scale from Figma here)

## Components

### UI Components
- **SideMenuUserCard**: User card component for side menus

### Common Components
- **Button**: Reusable button component (placeholder)
- **Input**: Reusable input component (placeholder)

### Layout Components
- **Header**: Page header component (placeholder)
- **Sidebar**: Side navigation component (placeholder)

## Adding New Components

When adding a new component from Figma:

1. Create component folder in appropriate category (`ui/`, `common/`, or `layout/`)
2. Follow the component structure:
   - `ComponentName.tsx` - Main component
   - `ComponentName.module.css` - Optional styles
   - `index.ts` - Barrel export
   - `README.md` - Documentation
3. Extract design tokens (colors, spacing) to `constants/`
4. Add examples in `src/examples/`
5. Update this documentation

