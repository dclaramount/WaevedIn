# HeaderMenuOption Component

A production-quality React component for displaying menu options in a header menu, based on Figma design specifications.

## Features

- ✅ Fully responsive design
- ✅ TypeScript support with proper type definitions
- ✅ Tailwind CSS styling
- ✅ Multiple variants (default, dashed, solid)
- ✅ Customizable props for dynamic content (text, icons, badges)
- ✅ Active/selected state support
- ✅ Accessible (keyboard navigation, ARIA roles)
- ✅ Semantic HTML structure
- ✅ Matches Figma design specs

## Usage

### Basic Example

```tsx
import { HeaderMenuOption } from '@/components/ui/HeaderMenuOption';

function App() {
  return (
    <HeaderMenuOption
      label="Home"
      icon={<HomeIcon />}
      onClick={() => console.log('Home clicked')}
    />
  );
}
```

### With Description

```tsx
<HeaderMenuOption
  label="Profile"
  description="View your profile"
  icon={<ProfileIcon />}
  onClick={handleProfileClick}
/>
```

### With Badge

```tsx
<HeaderMenuOption
  label="Messages"
  icon={<MessageIcon />}
  badge={3}
  onClick={handleMessagesClick}
/>
```

### Active State

```tsx
<HeaderMenuOption
  label="Dashboard"
  icon={<DashboardIcon />}
  active={true}
  onClick={handleDashboardClick}
/>
```

### With Custom Content

```tsx
<HeaderMenuOption onClick={handleClick}>
  <div className="flex flex-col items-center gap-2">
    <CustomIcon />
    <span>Custom Content</span>
  </div>
</HeaderMenuOption>
```

### Different Variants

```tsx
<HeaderMenuOption variant="dashed" label="Dashed" />
<HeaderMenuOption variant="solid" label="Solid" borderColor="#10B981" />
```

### Custom Dimensions (Matching Figma Instance)

```tsx
<HeaderMenuOption
  width={200}
  height={112}
  label="Menu Option"
  icon={<Icon />}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Option label or text |
| `description` | `string` | `undefined` | Option description or secondary text |
| `icon` | `React.ReactNode` | `undefined` | Icon component to display |
| `badge` | `string \| number` | `undefined` | Badge or count to display |
| `variant` | `'default' \| 'dashed' \| 'solid'` | `'dashed'` | Border style variant |
| `borderColor` | `string` | `'#8A38F5'` | Border color (hex code) |
| `active` | `boolean` | `false` | Active/selected state |
| `width` | `string \| number` | `200px` | Custom width |
| `height` | `string \| number` | `undefined` | Custom height (defaults to auto) |
| `className` | `string` | `''` | Additional CSS classes |
| `onClick` | `() => void` | `undefined` | Click handler function |
| `children` | `React.ReactNode` | `undefined` | Custom content (overrides label/description/icon) |

## Design Specifications

Based on Figma design:
- **Default Width**: `200px`
- **Default Height**: `112px` (for specific instance, but auto by default)
- **Padding**: `20px` (p-5)
- **Gap**: `20px` (gap-5)
- **Border**: `1px dashed #8A38F5`
- **Border Radius**: `5px` (rounded-[5px])
- **Layout**: Flex column with center alignment

## Responsive Behavior

The component is responsive by default:
- Base width: `200px` (matches Figma design)
- Height adapts to content by default (can be set to 112px to match Figma instance)
- On smaller screens, you can override with Tailwind responsive classes via `className` prop
- Text truncates on overflow to prevent layout breaks

## Accessibility

- Uses semantic `<div>` element with proper ARIA roles
- Keyboard navigation support (Enter/Space keys)
- Proper ARIA roles when interactive
- Focus states for keyboard users
- Screen reader friendly with proper text content

## Customization

You can customize the component using:
1. **Props**: Pass different values for dynamic content
2. **className**: Add custom Tailwind classes
3. **borderColor**: Change border color dynamically
4. **variant**: Switch between border styles
5. **width/height**: Override dimensions for specific instances
6. **children**: Provide completely custom content

## Example: Figma Instance Match

To match the exact Figma instance (200px × 112px):

```tsx
<HeaderMenuOption
  width={200}
  height={112}
  label="Menu Option"
  icon={<Icon />}
  onClick={handleClick}
/>
```

## Example: Header Menu List

```tsx
<div className="flex gap-2">
  <HeaderMenuOption
    label="Home"
    icon={<HomeIcon />}
    active={currentPage === 'home'}
    onClick={() => setCurrentPage('home')}
  />
  <HeaderMenuOption
    label="About"
    icon={<AboutIcon />}
    active={currentPage === 'about'}
    onClick={() => setCurrentPage('about')}
  />
  <HeaderMenuOption
    label="Contact"
    icon={<ContactIcon />}
    badge={2}
    active={currentPage === 'contact'}
    onClick={() => setCurrentPage('contact')}
  />
</div>
```

## Differences from SideMenuOption

- **Height**: HeaderMenuOption defaults to 112px height (shorter, more compact)
- **Use Case**: Optimized for horizontal header navigation
- **Layout**: Same flex column layout but designed for header placement

