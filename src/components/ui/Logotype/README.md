# Logotype Component

A production-quality React component for displaying logos, based on Figma design specifications.

## Features

- ✅ Fully responsive design
- ✅ TypeScript support with proper type definitions
- ✅ Tailwind CSS styling
- ✅ Multiple variants (default, dashed, solid)
- ✅ Supports image, text, and icon-based logos
- ✅ Customizable background and border colors
- ✅ Accessible (keyboard navigation, ARIA roles)
- ✅ Semantic HTML structure
- ✅ Matches Figma design specs

## Usage

### Basic Example with Image

```tsx
import { Logotype } from '@/components/ui/Logotype';

function App() {
  return (
    <Logotype
      src="/logo.png"
      alt="Company Logo"
    />
  );
}
```

### Text-Based Logo

```tsx
<Logotype
  text="ACME"
  onClick={() => navigate('/')}
/>
```

### Icon-Based Logo

```tsx
<Logotype
  icon={<CompanyIcon className="w-24 h-24 text-white" />}
  onClick={() => navigate('/')}
/>
```

### With Custom Colors

```tsx
<Logotype
  src="/logo.png"
  backgroundColor="#1a1a1a"
  borderColor="#10B981"
/>
```

### Different Variants

```tsx
<Logotype variant="dashed" src="/logo.png" />
<Logotype variant="solid" src="/logo.png" borderColor="#10B981" />
```

### Custom Dimensions (Matching Figma Instance)

```tsx
<Logotype
  width={189}
  height={161}
  src="/logo.png"
  alt="Logo"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | `undefined` | Logo image source URL |
| `alt` | `string` | `'Logo'` | Alt text for logo image |
| `text` | `string` | `undefined` | Text-based logo content |
| `icon` | `React.ReactNode` | `undefined` | Icon component for logo |
| `variant` | `'default' \| 'dashed' \| 'solid'` | `'dashed'` | Border style variant |
| `borderColor` | `string` | `'#8A38F5'` | Border color (hex code) |
| `backgroundColor` | `string` | `'#202020'` | Background color (hex code) |
| `width` | `string \| number` | `189px` | Custom width |
| `height` | `string \| number` | `161px` | Custom height |
| `className` | `string` | `''` | Additional CSS classes |
| `onClick` | `() => void` | `undefined` | Click handler function (makes logo clickable) |
| `children` | `React.ReactNode` | `undefined` | Custom content (overrides src/text/icon) |

## Design Specifications

Based on Figma design:
- **Default Width**: `189px`
- **Default Height**: `161px`
- **Background**: `#202020` (dark gray)
- **Border**: `1px dashed #8A38F5`
- **Border Radius**: `5px` (rounded-[5px])
- **Layout**: Flex with center alignment

## Responsive Behavior

The component is responsive by default:
- Base dimensions: `189px × 161px` (matches Figma design)
- Can be overridden with custom `width` and `height` props
- On smaller screens, you can override with Tailwind responsive classes via `className` prop
- Logo content (image/text/icon) scales appropriately within the container

## Accessibility

- Uses semantic `role="img"` or `role="button"` when clickable
- Proper `aria-label` for screen readers
- Keyboard navigation support (Enter/Space keys when clickable)
- Focus states for keyboard users
- Alt text support for images

## Customization

You can customize the component using:
1. **Props**: Pass different values for logo source, text, icon, colors
2. **className**: Add custom Tailwind classes
3. **borderColor**: Change border color dynamically
4. **backgroundColor**: Change background color dynamically
5. **variant**: Switch between border styles
6. **width/height**: Override dimensions for specific instances
7. **children**: Provide completely custom content

## Example: Figma Instance Match

To match the exact Figma instance (189px × 161px):

```tsx
<Logotype
  width={189}
  height={161}
  src="/logo.png"
  alt="Company Logo"
/>
```

## Example: Clickable Logo (Navigation)

```tsx
<Logotype
  src="/logo.png"
  alt="Home"
  onClick={() => navigate('/')}
/>
```

## Example: Responsive Logo

```tsx
<Logotype
  src="/logo.png"
  className="w-full sm:w-[189px] md:w-[250px] lg:w-[189px]"
/>
```

## Logo Types

The component supports three main logo types:

1. **Image Logo**: Use `src` prop with image URL
2. **Text Logo**: Use `text` prop with text content
3. **Icon Logo**: Use `icon` prop with React icon component
4. **Custom**: Use `children` prop for completely custom content

## Priority Order

When multiple logo props are provided, the priority is:
1. `children` (highest priority - overrides everything)
2. `src` (image)
3. `icon` (icon component)
4. `text` (text content)
5. Default placeholder (lowest priority)

