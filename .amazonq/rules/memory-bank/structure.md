# Project Structure

## Directory Architecture

### Root Level Configuration
```
qa-app/
├── .amazonq/rules/          # Amazon Q configuration and rules
├── .next/                   # Next.js build output (auto-generated)
├── public/                  # Static assets and icons
├── src/                     # Source code directory
├── package.json             # Project dependencies and scripts
├── next.config.ts           # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── eslint.config.mjs       # ESLint configuration
└── postcss.config.mjs      # PostCSS configuration
```

### Source Code Organization (`src/`)
```
src/
├── app/                     # Next.js App Router directory
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Home page component
│   ├── loading.tsx         # Global loading UI
│   ├── error.tsx           # Global error boundary
│   ├── globals.css         # Global styles and Tailwind imports
│   └── favicon.ico         # Application favicon
└── components/             # Reusable React components
    ├── AddTaskForm.tsx     # Task creation form component
    ├── TaskItem.tsx        # Individual task display component
    └── TaskList.tsx        # Task list container component
```

## Core Components & Relationships

### Application Architecture
The application follows Next.js App Router conventions with a component-based architecture:

**Root Layout (`layout.tsx`)**
- Provides global HTML structure and font loading
- Configures metadata and SEO settings
- Wraps all pages with consistent styling

**Main Page (`page.tsx`)**
- Central state management for tasks array
- Coordinates between AddTaskForm and TaskList components
- Handles all task operations (add, delete, reorder, priority changes)

**Component Hierarchy**
```
page.tsx (Main App)
├── AddTaskForm.tsx (Task Creation)
└── TaskList.tsx (Task Display)
    └── TaskItem.tsx (Individual Tasks)
```

### Data Flow Architecture
1. **State Management**: Centralized in main page component using React useState
2. **Props Flow**: Unidirectional data flow from parent to child components
3. **Event Handling**: Callback functions passed down for child-to-parent communication
4. **Task Operations**: All CRUD operations managed at the top level

### Component Responsibilities

**AddTaskForm Component**
- Form validation and submission
- User input handling (name, date, priority)
- Task creation with proper data structure

**TaskList Component**
- Task array rendering and empty state handling
- Drag and drop functionality implementation
- Task reordering logic and visual feedback

**TaskItem Component**
- Individual task display with priority visualization
- Action buttons for task manipulation
- Drag handle and visual state management

## Architectural Patterns

### Next.js App Router Pattern
- **File-based Routing**: Automatic routing based on file structure
- **Layout Composition**: Nested layouts for consistent UI structure
- **Loading & Error States**: Dedicated files for loading and error boundaries
- **Client Components**: 'use client' directive for interactive components

### Component Design Patterns
- **Container/Presentational**: Clear separation between logic and presentation
- **Compound Components**: TaskList manages TaskItem instances
- **Controlled Components**: Form inputs controlled by React state
- **Event Delegation**: Parent components handle child events through callbacks

### State Management Pattern
- **Lifting State Up**: All task state managed at the highest necessary level
- **Immutable Updates**: State updates using spread operators and array methods
- **Derived State**: Task sorting and filtering computed from primary state

### Styling Architecture
- **Utility-First CSS**: Tailwind CSS for rapid styling
- **Component-Scoped Styles**: Styles defined within component files
- **Design System**: Consistent color palette and spacing using CSS custom properties
- **Responsive Design**: Mobile-first approach with responsive utilities