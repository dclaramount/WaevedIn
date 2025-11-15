# SideMenuOption Component

A production-quality React component for displaying menu options in a side menu, based on Figma design specifications.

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
import { SideMenuOption } from '@/components/ui/SideMenuOption';

function App() {
  return (
    <SideMenuOption
      label="Dashboard"
      icon={<DashboardIcon />}
      onClick={() => console.log('Dashboard clicked')}
    />
  );
}
```

### With Description

```tsx
<SideMenuOption
  label="Settings"
  description="Manage your preferences"
  icon={<SettingsIcon />}
  onClick={handleSettingsClick}
/>
```

### With Badge

```tsx
<SideMenuOption
  label="Notifications"
  icon={<BellIcon />}
  badge={5}
  onClick={handleNotificationsClick}
/>
```

### Active State

```tsx
<SideMenuOption
  label="Home"
  icon={<HomeIcon />}
  active={true}
  onClick={handleHomeClick}
/>
```

### With Custom Content

```tsx
<SideMenuOption onClick={handleClick}>
  <div className="flex flex-col items-center gap-2">
    <CustomIcon />
    <span>Custom Content</span>
  </div>
</SideMenuOption>
```

### Different Variants

```tsx
<SideMenuOption variant="dashed" label="Dashed" />
<SideMenuOption variant="solid" label="Solid" borderColor="#10B981" />
```

### Custom Dimensions (Matching Figma Instance)

```tsx
<SideMenuOption
  width={200}
  height={428}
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
- **Default Height**: `428px` (for specific instance, but auto by default)
- **Padding**: `20px` (p-5)
- **Gap**: `20px` (gap-5)
- **Border**: `1px dashed #8A38F5`
- **Border Radius**: `5px` (rounded-[5px])
- **Layout**: Flex column with center alignment

## Responsive Behavior

The component is responsive by default:
- Base width: `200px` (matches Figma design)
- Height adapts to content by default (can be set to 428px to match Figma instance)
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

To match the exact Figma instance (200px × 428px):

```tsx
<SideMenuOption
  width={200}
  height={428}
  label="Menu Option"
  icon={<Icon />}
  onClick={handleClick}
/>
```

## Example: Menu List

```tsx
<div className="flex flex-col gap-2">
  <SideMenuOption
    label="Dashboard"
    icon={<DashboardIcon />}
    active={currentPage === 'dashboard'}
    onClick={() => setCurrentPage('dashboard')}
  />
  <SideMenuOption
    label="Settings"
    icon={<SettingsIcon />}
    active={currentPage === 'settings'}
    onClick={() => setCurrentPage('settings')}
  />
  <SideMenuOption
    label="Notifications"
    icon={<BellIcon />}
    badge={5}
    active={currentPage === 'notifications'}
    onClick={() => setCurrentPage('notifications')}
  />
</div>
```

