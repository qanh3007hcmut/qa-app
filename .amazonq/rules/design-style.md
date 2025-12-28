# MCP Design & Architecture Guidelines

This document establishes the mandatory design patterns, file structures, and user experience standards for the project. All contributions must adhere to these rules.

## 1. File Structure & Architecture

Requirement: strictly follow Next.js App Router conventions.

For every new route or major page segment, you must explicitly design and implement the following three files to ensure a robust user experience:

- layout.tsx: Define the shared UI (wrappers, navigation, sidebars) and layout structure for the route.

- loading.tsx: Implement a Skeleton UI or suspense fallback to provide immediate visual feedback while content loads. Never leave the user staring at a blank screen.

- error.tsx: Create a graceful error handling boundary. This component must include a way for the user to recover (e.g., a "Try Again" button).

## 2. UI Design Standards

### Requirement: Prioritize accessibility and visual clarity.

### Contrast & Visibility

- Contrast Ratios: Text must maintain a minimum contrast ratio of 4.5:1 against its background (WCAG AA standard).

- Dark Mode Compatibility: If dark mode is active, verify that text does not blend into dark backgrounds.

- Overlays & Depth:

    - When using modals, dropdowns, or tooltips, ensure sufficient contrast against the backdrop.
    - Use distinct shadows or borders to separate overlay components from the content below them.

## 3. UX & Interaction Patterns

### Requirement: Interactive elements must provide clear feedback for every state.

### Button Interactions

All buttons must implement the following three-state interaction model:

1. Hover State (:hover)

Scale: Slightly increase the size of the button (e.g., scale-105).

Color: Shift the background color density (e.g., darken the color by 10-20% or increase opacity) to indicate interactivity.

2. Focus State (:focus-visible)

indicator: Must display a visible ring or border (e.g., ring-2, ring-offset-2) to support keyboard navigation.

Accessibility: Never rely solely on color change for focus; distinct outline/geometry is required.

3. Active/Pressed State (:active)

Feedback: Provide immediate tactile feedback, such as a "pressed" effect (e.g., scale-95) or a distinct color highlight, confirming the click was registered.