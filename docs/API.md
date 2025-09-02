# Todo App API Documentation

## Overview

This document outlines the API endpoints and data structures for the Todo App. While the current implementation uses localStorage for data persistence, this API documentation serves as a blueprint for future backend integration.

## Base URL

```
https://api.example.com/v1
```

## Authentication

### Authentication Endpoints

#### Login

```
POST /auth/login
```

Request body:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "user": {
    "id": "user-123",
    "name": "John Doe",
    "email": "user@example.com",
    "createdAt": "2023-01-01T00:00:00.000Z"
  },
  "token": "jwt-token-here"
}
```

#### Register

```
POST /auth/register
```

Request body:
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "user": {
    "id": "user-123",
    "name": "John Doe",
    "email": "user@example.com",
    "createdAt": "2023-01-01T00:00:00.000Z"
  },
  "token": "jwt-token-here"
}
```

#### Logout

```
POST /auth/logout
```

Response:
```json
{
  "success": true
}
```

### Authentication Headers

All authenticated requests should include the following header:

```
Authorization: Bearer <jwt-token>
```

## Todo Endpoints

### Get All Todos

```
GET /todos
```

Query parameters:
- `completed` (boolean, optional): Filter by completion status
- `category` (string, optional): Filter by category ID
- `search` (string, optional): Search term for todo text
- `sort` (string, optional): Sort field (e.g., 'dueDate', 'priority', 'createdAt')
- `order` (string, optional): Sort order ('asc' or 'desc')

Response:
```json
[
  {
    "id": "todo-123",
    "text": "Buy groceries",
    "completed": false,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "category": {
      "id": "shopping",
      "name": "Shopping",
      "color": "236, 72, 153"
    },
    "priority": "high",
    "dueDate": "2023-01-02T00:00:00.000Z"
  },
  {
    "id": "todo-124",
    "text": "Finish project",
    "completed": true,
    "createdAt": "2023-01-01T00:00:00.000Z",
    "category": {
      "id": "work",
      "name": "Work",
      "color": "59, 130, 246"
    },
    "priority": "medium",
    "dueDate": null
  }
]
```

### Get a Single Todo

```
GET /todos/:id
```

Response:
```json
{
  "id": "todo-123",
  "text": "Buy groceries",
  "completed": false,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "category": {
    "id": "shopping",
    "name": "Shopping",
    "color": "236, 72, 153"
  },
  "priority": "high",
  "dueDate": "2023-01-02T00:00:00.000Z"
}
```

### Create a Todo

```
POST /todos
```

Request body:
```json
{
  "text": "Buy groceries",
  "category": {
    "id": "shopping",
    "name": "Shopping",
    "color": "236, 72, 153"
  },
  "priority": "high",
  "dueDate": "2023-01-02T00:00:00.000Z"
}
```

Response:
```json
{
  "id": "todo-123",
  "text": "Buy groceries",
  "completed": false,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "category": {
    "id": "shopping",
    "name": "Shopping",
    "color": "236, 72, 153"
  },
  "priority": "high",
  "dueDate": "2023-01-02T00:00:00.000Z"
}
```

### Update a Todo

```
PUT /todos/:id
```

Request body (all fields optional):
```json
{
  "text": "Buy groceries and milk",
  "completed": true,
  "category": {
    "id": "shopping",
    "name": "Shopping",
    "color": "236, 72, 153"
  },
  "priority": "medium",
  "dueDate": "2023-01-03T00:00:00.000Z"
}
```

Response:
```json
{
  "id": "todo-123",
  "text": "Buy groceries and milk",
  "completed": true,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T12:00:00.000Z",
  "category": {
    "id": "shopping",
    "name": "Shopping",
    "color": "236, 72, 153"
  },
  "priority": "medium",
  "dueDate": "2023-01-03T00:00:00.000Z"
}
```

### Delete a Todo

```
DELETE /todos/:id
```

Response:
```json
{
  "success": true
}
```

### Clear Completed Todos

```
POST /todos/clear-completed
```

Response:
```json
{
  "success": true,
  "count": 5
}
```

## Category Endpoints

### Get All Categories

```
GET /categories
```

Response:
```json
[
  {
    "id": "work",
    "name": "Work",
    "color": "59, 130, 246"
  },
  {
    "id": "personal",
    "name": "Personal",
    "color": "249, 115, 22"
  },
  {
    "id": "shopping",
    "name": "Shopping",
    "color": "236, 72, 153"
  },
  {
    "id": "health",
    "name": "Health",
    "color": "16, 185, 129"
  }
]
```

### Create a Category

```
POST /categories
```

Request body:
```json
{
  "name": "Education",
  "color": "124, 58, 237"
}
```

Response:
```json
{
  "id": "education",
  "name": "Education",
  "color": "124, 58, 237",
  "createdAt": "2023-01-01T00:00:00.000Z"
}
```

### Update a Category

```
PUT /categories/:id
```

Request body:
```json
{
  "name": "Learning",
  "color": "124, 58, 237"
}
```

Response:
```json
{
  "id": "education",
  "name": "Learning",
  "color": "124, 58, 237",
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T12:00:00.000Z"
}
```

### Delete a Category

```
DELETE /categories/:id
```

Response:
```json
{
  "success": true
}
```

## User Profile Endpoints

### Get User Profile

```
GET /user/profile
```

Response:
```json
{
  "id": "user-123",
  "name": "John Doe",
  "email": "user@example.com",
  "createdAt": "2023-01-01T00:00:00.000Z"
}
```

### Update User Profile

```
PUT /user/profile
```

Request body:
```json
{
  "name": "John Smith"
}
```

Response:
```json
{
  "id": "user-123",
  "name": "John Smith",
  "email": "user@example.com",
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T12:00:00.000Z"
}
```

## Data Import/Export Endpoints

### Export Todos

```
GET /todos/export
```

Response:
```
Content-Type: application/json
Content-Disposition: attachment; filename="todos-export-2023-01-01.json"
```

Response body:
```json
{
  "version": "1.0",
  "exportedAt": "2023-01-01T00:00:00.000Z",
  "todos": [
    {
      "id": "todo-123",
      "text": "Buy groceries",
      "completed": false,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "category": {
        "id": "shopping",
        "name": "Shopping",
        "color": "236, 72, 153"
      },
      "priority": "high",
      "dueDate": "2023-01-02T00:00:00.000Z"
    }
  ]
}
```

### Import Todos

```
POST /todos/import
```

Request body:
```json
{
  "version": "1.0",
  "exportedAt": "2023-01-01T00:00:00.000Z",
  "todos": [
    {
      "id": "todo-123",
      "text": "Buy groceries",
      "completed": false,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "category": {
        "id": "shopping",
        "name": "Shopping",
        "color": "236, 72, 153"
      },
      "priority": "high",
      "dueDate": "2023-01-02T00:00:00.000Z"
    }
  ],
  "strategy": "merge"
}
```

Response:
```json
{
  "success": true,
  "count": 1
}
```

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request

```json
{
  "error": "Bad Request",
  "message": "Invalid input data",
  "details": {
    "field": "text",
    "issue": "Text is required"
  }
}
```

### 401 Unauthorized

```json
{
  "error": "Unauthorized",
  "message": "Authentication required"
}
```

### 403 Forbidden

```json
{
  "error": "Forbidden",
  "message": "You do not have permission to access this resource"
}
```

### 404 Not Found

```json
{
  "error": "Not Found",
  "message": "Todo with ID 'todo-123' not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

## Data Models

### Todo

```typescript
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string; // ISO date string
  updatedAt?: string; // ISO date string
  category?: Category;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string; // ISO date string
}
```

### Category

```typescript
interface Category {
  id: string;
  name: string;
  color: string; // RGB values as string, e.g. "236, 72, 153"
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}
```

### User

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string; // ISO date string
  updatedAt?: string; // ISO date string
}
```

## Rate Limiting

API requests are subject to rate limiting:

- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

Rate limit headers are included in all responses:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1609459200
```

## Versioning

The API is versioned through the URL path. The current version is `v1`.

## CORS

The API supports Cross-Origin Resource Sharing (CORS) for all origins.

## Pagination

List endpoints support pagination through the following query parameters:

- `page`: Page number (default: 1)
- `limit`: Number of items per page (default: 20, max: 100)

Pagination information is included in the response headers:

```
X-Total-Count: 42
X-Page: 1
X-Per-Page: 20
X-Total-Pages: 3
```

