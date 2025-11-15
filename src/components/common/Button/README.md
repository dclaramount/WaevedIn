# Button Component

A production-quality React button component based on Figma design specifications.

## Features

- ✅ Fully responsive design
- ✅ TypeScript support with proper type definitions
- ✅ Tailwind CSS styling
- ✅ Multiple variants (primary, secondary, outline)
- ✅ Multiple sizes (sm, md, lg)
- ✅ Accessible (keyboard navigation, ARIA attributes)
- ✅ Semantic HTML structure
- ✅ Matches Figma design specs

## Usage

### Basic Example

```tsx
import { Button } from '@/components/common/Button';

function App() {
  return (
    <Button onClick={() => console.log('clicked')}>
      Click me
    </Button>
  );
}
```

### With Variants

```tsx
<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="outline">Outline Button</Button>
```

### With Sizes

```tsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Full Width

```tsx
<Button fullWidth onClick={handleClick}>
  Full Width Button
</Button>
```

### Custom Dimensions (Matching Figma Instance)

```tsx
<Button
  width={128}
  height={452}
  onClick={handleClick}
>
  Tall Button
</Button>
```

### Disabled State

```tsx
<Button disabled onClick={handleClick}>
  Disabled Button
</Button>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | - | Button content (required) |
| `onClick` | `() => void` | `undefined` | Click handler function |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `'primary'` | Button style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `disabled` | `boolean` | `false` | Disabled state |
| `fullWidth` | `boolean` | `false` | Full width button |
| `borderColor` | `string` | `'#8A38F5'` | Border color (hex code) |
| `width` | `string \| number` | `128px` | Custom width |
| `height` | `string \| number` | `auto` | Custom height |
| `className` | `string` | `''` | Additional CSS classes |

## Design Specifications

Based on Figma design:
- **Default Width**: `128px`
- **Padding**: `20px` (p-5)
- **Gap**: `20px` (gap-5)
- **Border**: `1px dashed #8A38F5`
- **Border Radius**: `5px` (rounded-[5px])
- **Layout**: Flex column with center alignment

## Responsive Behavior

The component is responsive by default:
- Base width: `128px` (matches Figma design)
- Can be overridden with `fullWidth` prop or custom `width`
- Height adapts to content by default
- Custom height can be set via `height` prop

## Accessibility

- Uses semantic `<button>` element
- Proper `type` attribute support
- `aria-disabled` for disabled state
- Keyboard navigation support (native button behavior)
- Focus states included in Tailwind classes

## Customization

You can customize the component using:
1. **Props**: Pass different values for variant, size, etc.
2. **className**: Add custom Tailwind classes
3. **borderColor**: Change border color dynamically
4. **width/height**: Override dimensions for specific instances

## Example: Figma Instance Match

To match the exact Figma instance (128px × 452px):

```tsx
<Button
  width={128}
  height={452}
  variant="primary"
  onClick={handleClick}
>
  Button Content
</Button>
```

