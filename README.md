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

