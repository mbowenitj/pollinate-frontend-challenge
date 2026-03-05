# Pollinate Frontend Challenge

A production-ready Angular application for managing users and their todo items, built with scalability and performance in mind.

##Challenge Overview

This project is a solution to the Pollinate Senior Frontend Developer technical task. The application demonstrates:

- **User Management**: Fetch and display a list of users from JSONPlaceholder API
- **Todo Management**: View, filter, and manage todos associated with specific users
- **State Management**: Signal-based reactive state management with computed values
- **Performance**: Lazy loading, OnPush change detection, and pagination
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation
- **Testing**: Comprehensive unit tests with Jasmine and Karma

The functionality is intentionally simple, but the architecture is designed to scale - demonstrating how to model related state, structure an Angular codebase, and balance correctness, performance, accessibility, and maintainability.

## 🚀 Features

- ✅ Users list with loading/error states
- ✅ User-specific todo filtering
- ✅ Add new todos (local state)
- ✅ Pagination for todo lists (10 items per page)
- ✅ Pagination for users list (10 items per page)
- ✅ Responsive 2-column grid layout
- ✅ Signal-based state management
- ✅ Lazy-loaded routes
- ✅ Accessibility compliant (ARIA labels, semantic HTML)
- ✅ Full test coverage with Jasmine

## Prerequisites

Before you begin, ensure you have the following installed:

```bash
# Check your Node.js version
node -v
# Should show v18.20.8 or higher

## Clone repo

```bash
git clone <repository-url>
```
## Navigate to the project directory

```bash
cd pollinate-frontend-challenge
```

## Install Dependencies
To start a local development server, run:

```bash
npm install
```

## Development server

To start a local development server, run:

```bash
ng serve
```

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Key Architectural Decisions
1. Signal-Based State Management
Used Angular signals for reactive state management with computed values for derived data. This provides:

Predictable state updates with immutable patterns

Fine-grained reactivity without external libraries

Smaller bundle size compared to NgRx or Akita

2. Feature-Based Structure
Organized code by features (users, todos) rather than by technical role. This makes it easy to:

Add new features without affecting existing ones

Implement lazy loading at the feature level

Maintain clear separation of concerns

3. Lazy Loading Routes
Implemented lazy loading for all feature routes to:

Reduce initial bundle size

Improve initial load time

Scale efficiently as the application grows

4. Performance Optimizations
ChangeDetectionStrategy.OnPush throughout to minimize change detection cycles

Pagination for large lists (10 items per page)

TrackBy functions for all *ngFor loops

Computed signals to avoid unnecessary recalculations

5. Reusable Pagination Component
Created a generic pagination component that handles:

Page calculation and navigation

Visible page numbers with smart ellipsis

Accessibility attributes for screen readers

6. Accessibility First
Semantic HTML elements throughout

ARIA labels and roles for all interactive elements

Keyboard navigation support

Proper focus management

7. CSS Variables for Theming
Used CSS custom properties for consistent theming:

Easy to customize colors globally

Dark mode ready

Consistent design language across components

## What I'd Improve With More Time
1. Virtual Scrolling
Implement CDK Virtual Scroll for truly massive lists to improve performance with hundreds of items.

2. Dark Mode
Add dark mode support using CSS variables and media queries.

3. E2E Testing
Add Playwright or Cypress tests for critical user journeys:

User selection flow

Todo addition and toggling

Pagination navigation

4. Error Tracking
Integrate Sentry for production error monitoring and user feedback.

5. Request Caching
Implement HTTP caching with refresh strategies to reduce API calls and improve offline experience.

6. Animations
Add smooth transitions for page changes and todo completion toggling.

7. Search and Filter
Add search functionality for users and todos with debounced input.

8. Bulk Actions
Allow batch completion/deletion of todos.

9. Keyboard Shortcuts
Add keyboard shortcuts for power users (e.g., Ctrl+N for new todo).

10. PWA Support
Convert to Progressive Web App for offline capability and mobile installation.



