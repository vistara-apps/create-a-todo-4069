# Todo App Architecture

## Overview

This document outlines the architecture of the Todo App, including its component structure, data flow, and technical decisions.

## Technology Stack

- **Frontend Framework**: React
- **Build Tool**: Vite
- **CSS Framework**: TailwindCSS
- **Icons**: Lucide React
- **State Management**: React Context API + useState hooks
- **Data Persistence**: localStorage (client-side storage)
- **Future Backend**: RESTful API (documented in API.md)

## Application Structure

```
src/
├── components/         # UI components
│   ├── auth/           # Authentication-related components
│   │   ├── LoginForm.jsx
│   │   ├── RegisterForm.jsx
│   │   └── UserProfile.jsx
│   ├── CategoryFilter.jsx
│   ├── ErrorBoundary.jsx
│   ├── ExportImportButtons.jsx
│   ├── FloatingElements.jsx
│   ├── SearchBar.jsx
│   ├── Toast.jsx
│   ├── TodoInput.jsx
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   └── TodoStats.jsx
├── context/            # React Context providers
│   └── AuthContext.jsx
├── services/           # Service layer for data operations
│   ├── apiClient.js
│   └── todoService.js
├── utils/              # Utility functions
│   └── exportImport.js
├── App.jsx             # Main application component
├── index.css           # Global styles
└── main.jsx            # Application entry point
```

## Component Architecture

### Core Components

1. **App.jsx**
   - Main application container
   - Manages global state
   - Handles routing between authenticated and unauthenticated views
   - Coordinates data flow between components

2. **TodoInput.jsx**
   - Form for adding new todos
   - Handles todo text input
   - Provides category, priority, and due date selection
   - Validates input before submission

3. **TodoList.jsx**
   - Renders the list of todos
   - Handles empty state display
   - Maps todo data to TodoItem components

4. **TodoItem.jsx**
   - Displays individual todo items
   - Provides toggle, edit, and delete functionality
   - Shows metadata (category, priority, due date)
   - Handles inline editing of todos

5. **TodoStats.jsx**
   - Displays completion statistics
   - Shows progress bar
   - Provides "Clear completed" functionality

### Supporting Components

1. **CategoryFilter.jsx**
   - Allows filtering todos by category
   - Displays category buttons with appropriate colors

2. **SearchBar.jsx**
   - Provides text search functionality
   - Includes debounced search to prevent excessive filtering

3. **ExportImportButtons.jsx**
   - Provides UI for exporting and importing todo data
   - Handles file selection and validation

4. **Toast.jsx**
   - Displays notification messages
   - Supports different message types (success, error, info, warning)
   - Auto-dismisses after a configurable duration

5. **ErrorBoundary.jsx**
   - Catches and handles JavaScript errors
   - Prevents entire app from crashing
   - Displays user-friendly error messages

6. **FloatingElements.jsx**
   - Provides decorative background elements
   - Enhances visual appeal with animations

### Authentication Components

1. **LoginForm.jsx**
   - Handles user login
   - Validates input
   - Displays error messages

2. **RegisterForm.jsx**
   - Handles user registration
   - Validates input
   - Displays error messages

3. **UserProfile.jsx**
   - Displays user information
   - Provides profile editing functionality
   - Includes logout button

## Data Flow

### State Management

The application uses a combination of React Context and component-level state:

1. **Authentication State** (AuthContext.jsx)
   - Manages user authentication state
   - Provides login, register, and logout functions
   - Stores user information

2. **Todo State** (App.jsx)
   - Manages the list of todos
   - Handles filtering and searching
   - Coordinates with todoService for data operations

3. **UI State** (Component-level)
   - Each component manages its own UI state
   - Examples: form inputs, edit mode, expanded/collapsed states

### Data Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│ AuthContext │     │   App.jsx   │     │ TodoService │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       │  User State       │                   │
       ├───────────────────┤                   │
       │                   │                   │
       │                   │  Todo Operations  │
       │                   ├───────────────────┤
       │                   │                   │
┌──────┴──────┐     ┌──────┴──────┐     ┌──────┴──────┐
│  Auth UI    │     │   Todo UI   │     │ localStorage │
│ Components  │     │ Components  │     │  (or API)   │
└─────────────┘     └─────────────┘     └─────────────┘
```

## Service Layer

The application implements a service layer to abstract data operations:

1. **todoService.js**
   - Provides methods for CRUD operations on todos
   - Currently uses localStorage for persistence
   - Structured to easily switch to API calls in the future

2. **apiClient.js**
   - Provides a client for making HTTP requests
   - Currently implements mock responses
   - Will be updated to make actual API calls when a backend is available

## Data Models

### Todo

```typescript
interface Todo {
  id: number | string;
  text: string;
  completed: boolean;
  createdAt: string; // ISO date string
  category?: {
    id: string;
    name: string;
    color: string; // RGB values as string
  };
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string; // ISO date string
}
```

### User

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string; // ISO date string
}
```

## Authentication Flow

1. **Login/Register**
   - User submits credentials
   - AuthContext validates and authenticates
   - User information is stored in localStorage
   - UI updates to show authenticated view

2. **Session Persistence**
   - On app load, AuthContext checks localStorage for existing user
   - If found, user is automatically logged in
   - If not found or invalid, user sees login/register view

3. **Logout**
   - User clicks logout
   - AuthContext clears user data from localStorage
   - UI updates to show login/register view

## Error Handling

1. **Component-level Error Handling**
   - Try/catch blocks for async operations
   - Error states in components
   - Toast notifications for user feedback

2. **Global Error Handling**
   - ErrorBoundary component catches JavaScript errors
   - Prevents app crashes
   - Displays user-friendly error messages

3. **Form Validation**
   - Input validation before submission
   - Error messages for invalid inputs
   - Disabled submit buttons for invalid forms

## Performance Considerations

1. **Optimized Rendering**
   - Filtered todos are computed in useEffect to prevent unnecessary re-renders
   - List items use keys for efficient DOM updates

2. **Debounced Search**
   - Search input uses debounce to prevent excessive filtering on each keystroke

3. **Lazy Loading**
   - Authentication components are only rendered when needed

## Accessibility

1. **Semantic HTML**
   - Proper heading hierarchy
   - Semantic elements (button, form, input, etc.)

2. **ARIA Attributes**
   - aria-label for buttons without text
   - aria-pressed for toggle buttons
   - aria-expanded for collapsible sections

3. **Keyboard Navigation**
   - All interactive elements are focusable
   - Logical tab order
   - Keyboard shortcuts for common actions

## Future Enhancements

1. **Backend Integration**
   - Replace localStorage with API calls
   - Implement authentication with JWT
   - Add server-side validation

2. **Advanced Features**
   - Recurring todos
   - Subtasks
   - Attachments
   - Sharing and collaboration

3. **Performance Improvements**
   - Implement React.memo for performance-critical components
   - Add virtualized list for large todo collections
   - Implement code splitting for larger bundles

4. **Offline Support**
   - Add service worker for offline functionality
   - Implement sync when connection is restored

## Deployment Architecture

The application is designed to be deployed as a static site with the following architecture:

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   CDN       │     │  Static     │     │  Backend    │
│ (Cloudflare)│────▶│  Hosting    │────▶│   API       │
└─────────────┘     │ (Vercel)    │     │ (Express)   │
                    └─────────────┘     └─────────────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │  Database   │
                                        │ (MongoDB)   │
                                        └─────────────┘
```

## Conclusion

The Todo App follows a component-based architecture with clear separation of concerns. The service layer abstracts data operations, making it easy to switch from localStorage to a backend API in the future. The application is designed with performance, accessibility, and user experience in mind.

