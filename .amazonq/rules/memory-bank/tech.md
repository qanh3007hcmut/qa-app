# Technology Stack

## Core Technologies

### Frontend Framework
- **Next.js 16.1.1**: React-based full-stack framework with App Router
- **React 19.2.3**: Latest React with concurrent features and improved performance
- **React DOM 19.2.3**: React rendering library for web applications
- **TypeScript 5.x**: Static type checking for enhanced developer experience

### Styling & Design
- **Tailwind CSS 4.x**: Utility-first CSS framework for rapid UI development
- **PostCSS**: CSS processing with Tailwind integration
- **CSS Custom Properties**: Dynamic theming and color management
- **Geist Font Family**: Modern typography from Vercel

### Development Tools
- **ESLint 9.x**: Code linting with Next.js configuration
- **Babel React Compiler 1.0.0**: Experimental React compiler for optimization
- **TypeScript Definitions**: Type definitions for Node.js, React, and React DOM

## Build System & Configuration

### Next.js Configuration (`next.config.ts`)
```typescript
const nextConfig: NextConfig = {
  reactCompiler: true,  // Enable experimental React compiler
};
```

### Package Scripts
```json
{
  "dev": "next dev",        // Development server
  "build": "next build",    // Production build
  "start": "next start",    // Production server
  "lint": "eslint"          // Code linting
}
```

### TypeScript Configuration
- **Strict Mode**: Enabled for type safety
- **Path Mapping**: Configured for clean imports
- **JSX**: React JSX transform enabled
- **Module Resolution**: Node.js style module resolution

## Development Environment

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build
```

### Development Server
- **Port**: http://localhost:3000 (default)
- **Hot Reload**: Automatic page refresh on file changes
- **Fast Refresh**: React component state preservation during updates
- **Turbopack**: Next.js bundler for faster development builds

## Architecture Decisions

### React Compiler Integration
- **Experimental Feature**: React Compiler enabled for automatic optimization
- **Performance Benefits**: Automatic memoization and optimization
- **Future-Proofing**: Preparation for React's compilation future

### App Router Adoption
- **Modern Routing**: Next.js 13+ App Router for improved developer experience
- **File-based Routing**: Automatic route generation from file structure
- **Layout System**: Nested layouts for consistent UI structure
- **Loading States**: Built-in loading and error boundary support

### TypeScript Integration
- **Type Safety**: Full TypeScript coverage for components and utilities
- **Interface Definitions**: Shared interfaces for data structures
- **Development Experience**: Enhanced IDE support and error catching

### Styling Strategy
- **Utility-First**: Tailwind CSS for rapid prototyping and consistent design
- **Component Styles**: Inline Tailwind classes for component-specific styling
- **Design Tokens**: CSS custom properties for theme management
- **Responsive Design**: Mobile-first responsive utilities

## Performance Optimizations

### Next.js Features
- **Automatic Code Splitting**: Component-level code splitting
- **Image Optimization**: Built-in next/image optimization
- **Font Optimization**: Automatic font loading optimization with next/font
- **Static Generation**: Pre-rendering for improved performance

### React Optimizations
- **React Compiler**: Automatic optimization of React components
- **Concurrent Features**: React 19 concurrent rendering capabilities
- **State Management**: Efficient state updates with proper dependency arrays

### Build Optimizations
- **Tree Shaking**: Unused code elimination
- **Minification**: JavaScript and CSS minification
- **Compression**: Gzip compression for production builds
- **Bundle Analysis**: Built-in bundle analyzer for optimization insights

## Browser Support
- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile, Samsung Internet
- **Progressive Enhancement**: Graceful degradation for older browsers
- **Accessibility**: WCAG 2.1 AA compliance for screen readers and keyboard navigation