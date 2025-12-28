# Development Guidelines

## Code Quality Standards

### TypeScript Usage (100% of components)
- **Strict Typing**: All components use explicit TypeScript interfaces
- **Interface Definitions**: Shared interfaces defined at component level for data structures
- **Type Safety**: Props, state, and function parameters are fully typed
- **Generic Types**: Use of generic types like `Omit<Task, 'id'>` for derived types

### Component Architecture Patterns

#### Client Component Declaration (100% of interactive components)
```typescript
'use client';
```
- **Mandatory**: All interactive components must start with 'use client' directive
- **Placement**: Always the first line of component files
- **Scope**: Applied to components using hooks, event handlers, or browser APIs

#### Interface Definitions (Consistent pattern)
```typescript
interface Task {
  id: number;
  name: string;
  priority: number;
  dueDate: string;
}

interface ComponentProps {
  // Props definition
}
```
- **Naming**: Interface names use PascalCase with descriptive suffixes (Props, State)
- **Placement**: Defined at the top of component files after imports
- **Reusability**: Shared interfaces duplicated across components for clarity

#### Default Export Pattern (100% compliance)
```typescript
export default function ComponentName({ props }: ComponentProps) {
  // Component logic
}
```
- **Function Declaration**: Use function declarations, not arrow functions for default exports
- **Naming**: Component names match file names exactly
- **Props Destructuring**: Props destructured in function parameters

### State Management Patterns

#### React Hooks Usage (Consistent patterns)
```typescript
const [state, setState] = useState<Type>(initialValue);
const ref = useRef<Type>(initialValue);
```
- **Type Annotations**: All useState calls include explicit type parameters
- **Naming**: State variables use descriptive names, setters follow setState pattern
- **Refs**: useRef used for DOM references and mutable values

#### Immutable State Updates (100% compliance)
```typescript
setTasks(prev => [...prev, newTask].sort((a, b) => b.priority - a.priority));
setTasks(prev => prev.map(task => 
  task.id === id ? { ...task, priority: newPriority } : task
));
```
- **Spread Operators**: Always use spread operators for array/object updates
- **Functional Updates**: Use functional setState when depending on previous state
- **No Mutations**: Never mutate state directly, always create new objects/arrays

### Event Handling Patterns

#### Event Handler Naming (Consistent convention)
```typescript
const handleSubmit = (e: React.FormEvent) => { /* logic */ };
const handleDragStart = (e: React.DragEvent, taskId: number) => { /* logic */ };
```
- **Prefix**: All event handlers start with 'handle' prefix
- **Descriptive**: Names describe the action being handled
- **Type Safety**: Event parameters properly typed with React event types

#### Callback Props Pattern (100% usage)
```typescript
interface Props {
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onDeleteTask: (id: number) => void;
}
```
- **Naming**: Callback props use 'on' prefix followed by action name
- **Type Safety**: Function signatures explicitly typed
- **Single Responsibility**: Each callback handles one specific action

### Styling Conventions

#### Tailwind CSS Classes (Consistent patterns)
```typescript
className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500"
```
- **Gradient Backgrounds**: Consistent use of `bg-gradient-to-r` with color stops
- **Interactive States**: All buttons implement hover, active, and focus-visible states
- **Transitions**: `transition-all duration-300` for smooth animations
- **Transform Effects**: `hover:scale-105 active:scale-95` for tactile feedback

#### Dark Mode Support (100% coverage)
```typescript
className="text-gray-600 dark:text-gray-300"
className="bg-white/80 dark:bg-gray-800/80"
```
- **Dual Classes**: Every color class paired with dark mode variant
- **Opacity Modifiers**: Use of `/80` `/90` for transparency effects
- **Consistent Palette**: Gray scale progression for text and backgrounds

#### Responsive Design Patterns
```typescript
className="flex flex-wrap gap-4"
className="grow mr-4"
className="container mx-auto p-6"
```
- **Flexbox Layout**: Consistent use of flexbox for component layouts
- **Gap Spacing**: Use of `gap-` utilities instead of margins where possible
- **Container Pattern**: `container mx-auto` for centered content areas

### Component Structure Patterns

#### Early Returns for Edge Cases (100% usage)
```typescript
if (tasks.length === 0) {
  return (
    <div className="text-center py-12">
      {/* Empty state JSX */}
    </div>
  );
}
```
- **Guard Clauses**: Handle edge cases with early returns
- **Empty States**: Provide meaningful empty state messages
- **Consistent Structure**: Similar layout patterns for empty states

#### Helper Functions (Consistent placement)
```typescript
const getPriorityColor = (priority: number) => {
  if (priority >= 9) return 'from-red-400 to-red-600 border-red-300';
  // ... more conditions
};
```
- **Pure Functions**: Helper functions are pure and deterministic
- **Placement**: Defined before component function
- **Naming**: Descriptive names starting with 'get' for computed values

### Accessibility Patterns

#### Focus Management (100% compliance)
```typescript
className="focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500"
title="Move to top"
```
- **Focus Rings**: All interactive elements have visible focus indicators
- **Tooltips**: Button elements include title attributes for screen readers
- **Keyboard Navigation**: Focus-visible used instead of focus for better UX

#### Semantic HTML (Consistent usage)
```typescript
<main className="...">
<ul className="space-y-3">
<li className="...">
<button type="submit">
```
- **Semantic Elements**: Proper use of main, ul, li, button elements
- **Form Semantics**: Form elements properly typed and structured
- **List Structures**: Task lists use proper ul/li hierarchy

### Performance Optimization Patterns

#### Efficient Re-renders (Consistent approach)
```typescript
{tasks.map((task) => (
  <TaskItem
    key={task.id}
    task={task}
    onDelete={() => onDeleteTask(task.id)}
  />
))}
```
- **Stable Keys**: Use stable, unique keys for list items
- **Inline Functions**: Acceptable for event handlers in this codebase
- **Props Drilling**: Direct prop passing preferred over context for simple state

#### State Optimization
```typescript
const [draggedItem, setDraggedItem] = useState<number | null>(null);
const dragCounter = useRef(0);
```
- **Minimal State**: Only store necessary state, derive computed values
- **Refs for Non-Render**: Use refs for values that don't trigger re-renders
- **Null Initialization**: Use null for optional state values

### Error Handling Patterns

#### Defensive Programming (Consistent approach)
```typescript
if (!draggedTask || !targetTask) return;
if (!task) return;
```
- **Guard Clauses**: Check for null/undefined before operations
- **Early Returns**: Exit early from functions when conditions not met
- **Type Safety**: Rely on TypeScript for compile-time error prevention

### Import/Export Conventions

#### Import Organization (Consistent pattern)
```typescript
'use client';

import { useState, useRef } from 'react';
import ComponentName from './ComponentName';
```
- **Client Directive**: Always first line when needed
- **React Imports**: React hooks imported from 'react'
- **Relative Imports**: Local components imported with relative paths
- **No Default React**: React not imported when using JSX transform