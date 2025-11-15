# SideMenuUserCard Component

A production-quality React component for displaying user information in a side menu, based on Figma design specifications.

## Features

- ✅ Fully responsive design
- ✅ TypeScript support with proper type definitions
- ✅ Tailwind CSS styling
- ✅ Multiple variants (default, dashed, solid)
- ✅ Customizable props for dynamic content
- ✅ Accessible (keyboard navigation, ARIA roles)
- ✅ Semantic HTML structure

## Usage

### Basic Example

```tsx
import { SideMenuUserCard } from '@/components/ui/SideMenuUserCard';

function App() {
  return (
    <SideMenuUserCard
      name="John Doe"
      email="john.doe@example.com"
      avatar="https://example.com/avatar.jpg"
    />
  );
}
```

### With Icon

```tsx
import { SideMenuUserCard } from '@/components/ui/SideMenuUserCard';
import { UserIcon } from '@heroicons/react/24/outline';

function App() {
  return (
    <SideMenuUserCard
      name="Jane Smith"
      email="jane@example.com"
      icon={<UserIcon className="w-12 h-12 text-purple-600" />}
    />
  );
}
```

### With Custom Variant

```tsx
<SideMenuUserCard
  name="Bob Johnson"
  email="bob@example.com"
  variant="solid"
  borderColor="#FF5733"
  onClick={() => console.log('Card clicked')}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `'User Name'` | User's name or display text |
| `email` | `string` | `'user@example.com'` | User's email or secondary text |
| `avatar` | `string \| React.ReactNode` | `undefined` | Avatar image URL or React node |
| `icon` | `React.ReactNode` | `undefined` | Custom icon component |
| `variant` | `'default' \| 'dashed' \| 'solid'` | `'dashed'` | Border style variant |
| `borderColor` | `string` | `'#8A38F5'` | Border color (hex code) |
| `className` | `string` | `''` | Additional CSS classes |
| `onClick` | `() => void` | `undefined` | Click handler function |

## Responsive Behavior

The component is responsive by default:
- Base width: `200px` (matches Figma design)
- On smaller screens, you can override with Tailwind responsive classes via `className` prop
- Text truncates on overflow to prevent layout breaks

## Styling

The component uses Tailwind CSS and matches the Figma specifications:
- Padding: `20px` (p-5)
- Gap: `20px` (gap-5)
- Border radius: `5px` (rounded-[5px])
- Border: `1px dashed #8A38F5` (default)

## Accessibility

- Uses semantic `<article>` element
- Keyboard navigation support (Enter/Space keys)
- Proper ARIA roles when interactive
- Focus states for keyboard users

## Customization

You can customize the component using:
1. **Props**: Pass different values for dynamic content
2. **className**: Add custom Tailwind classes
3. **borderColor**: Change border color dynamically
4. **variant**: Switch between border styles

## Example: Responsive Override

```tsx
<SideMenuUserCard
  name="Responsive User"
  email="responsive@example.com"
  className="w-full sm:w-[200px] md:w-[250px]"
/>
```

