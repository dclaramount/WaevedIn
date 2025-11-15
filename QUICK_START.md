# Quick Start Guide - Adding Components from Figma

This guide will help you quickly add new components from Figma to the project.

## Step-by-Step Process

### 1. Copy CSS from Figma
- Select the element in Figma
- Copy the CSS properties
- Note the dimensions, colors, spacing, and other design tokens

### 2. Create Component Folder
```bash
mkdir -p src/components/ui/YourComponentName
```

### 3. Create Component File
Create `src/components/ui/YourComponentName/YourComponentName.tsx`:

```tsx
import React from 'react';

export interface YourComponentNameProps {
  // Add props based on what needs to be dynamic
  className?: string;
}

export const YourComponentName: React.FC<YourComponentNameProps> = ({
  className = '',
}) => {
  // Convert Figma CSS to Tailwind classes
  // Extract colors to constants/colors.ts if reusable
  // Extract spacing to constants/spacing.ts if reusable
  
  return (
    <div className={`box-border flex flex-col ${className}`}>
      {/* Your component JSX */}
    </div>
  );
};

export default YourComponentName;
```

### 4. Create Barrel Export
Create `src/components/ui/YourComponentName/index.ts`:

```tsx
export { YourComponentName, type YourComponentNameProps } from './YourComponentName';
export { default } from './YourComponentName';
```

### 5. Export from UI Index
Add to `src/components/ui/index.ts`:

```tsx
export { YourComponentName, type YourComponentNameProps } from './YourComponentName';
```

### 6. Extract Design Tokens (if needed)
If colors/spacing are reusable, add to:
- `src/constants/colors.ts` - For color values
- `src/constants/spacing.ts` - For spacing values

### 7. Create Examples
Create `src/examples/YourComponentName.examples.tsx`:

```tsx
import { YourComponentName } from '../components/ui/YourComponentName';

export const BasicExample = () => {
  return <YourComponentName />;
};
```

### 8. Add Documentation
Create `src/components/ui/YourComponentName/README.md` with:
- Component description
- Props table
- Usage examples
- Design notes from Figma

## Converting Figma CSS to Tailwind

### Common Conversions

| Figma CSS | Tailwind Class |
|-----------|---------------|
| `display: flex` | `flex` |
| `flex-direction: column` | `flex-col` |
| `align-items: center` | `items-center` |
| `padding: 20px` | `p-5` |
| `gap: 20px` | `gap-5` |
| `width: 200px` | `w-[200px]` |
| `height: 172px` | `h-[172px]` |
| `border: 1px dashed #8A38F5` | `border border-dashed` + inline style for color |
| `border-radius: 5px` | `rounded-[5px]` |
| `box-sizing: border-box` | `box-border` |

### Custom Values
For exact Figma values, use Tailwind's arbitrary values:
- Width: `w-[200px]`
- Height: `h-[172px]`
- Border radius: `rounded-[5px]`
- Custom colors: Use inline styles or add to `tailwind.config.js`

## Example: SideMenuUserCard

See `src/components/ui/SideMenuUserCard/` for a complete example of:
- Component implementation
- Props interface
- Tailwind CSS conversion
- Documentation
- Examples

## Tips

1. **Start with structure**: Get the layout right first, then add styling
2. **Make props dynamic**: Identify what should be configurable (text, colors, sizes)
3. **Extract tokens**: If a color/spacing appears multiple times, add to constants
4. **Test responsiveness**: Use Tailwind responsive classes (`sm:`, `md:`, `lg:`)
5. **Document as you go**: Write the README while the component is fresh in your mind

## Need Help?

- Check `PROJECT_STRUCTURE.md` for detailed organization
- See `docs/design-system.md` for design tokens
- Review existing components for patterns

