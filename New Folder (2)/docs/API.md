# API Documentation

Complete API documentation for the Fullstack Authentication & Dashboard application.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### 🔐 Authentication

#### Register User

Create a new user account.

**Endpoint:** `POST /auth/signup`

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4f1a",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "",
    "avatar": "",
    "role": "user"
  }
}
```

**Error Responses:**

400 - Validation Error:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Please provide a valid email",
      "param": "email"
    }
  ]
}
```

400 - User Already Exists:
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

---

#### Login User

Authenticate and receive a JWT token.

**Endpoint:** `POST /auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4f1a",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "Software Developer",
    "avatar": "https://example.com/avatar.jpg",
    "role": "user"
  }
}
```

**Error Responses:**

401 - Invalid Credentials:
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 👤 User Profile

#### Get User Profile

Retrieve the authenticated user's profile.

**Endpoint:** `GET /user/profile`

**Access:** Private (requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4f1a",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "Software Developer",
    "avatar": "https://example.com/avatar.jpg",
    "role": "user",
    "createdAt": "2023-12-01T10:30:00.000Z"
  }
}
```

**Error Responses:**

401 - Unauthorized:
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

---

#### Update User Profile

Update the authenticated user's profile information.

**Endpoint:** `PUT /user/profile`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "bio": "Senior Software Developer",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

**Note:** All fields are optional. Only include fields you want to update.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4f1a",
    "name": "John Updated",
    "email": "john.updated@example.com",
    "bio": "Senior Software Developer",
    "avatar": "https://example.com/new-avatar.jpg",
    "role": "user"
  }
}
```

**Error Responses:**

400 - Email Already Exists:
```json
{
  "success": false,
  "message": "Email already in use"
}
```

---

### ✅ Tasks

#### Get All Tasks

Retrieve all tasks for the authenticated user with optional filtering.

**Endpoint:** `GET /tasks`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (`pending`, `in-progress`, `completed`)
- `priority` (optional): Filter by priority (`low`, `medium`, `high`)
- `search` (optional): Search in title and description
- `sortBy` (optional): Sort field (default: `createdAt`)
- `order` (optional): Sort order (`asc`, `desc`, default: `desc`)

**Example Requests:**
```
GET /tasks
GET /tasks?status=in-progress
GET /tasks?priority=high
GET /tasks?search=meeting
GET /tasks?status=pending&priority=high&sortBy=dueDate&order=asc
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 3,
  "tasks": [
    {
      "_id": "60d5ec49f1b2c72b8c8e4f1b",
      "title": "Complete project documentation",
      "description": "Write comprehensive API docs",
      "status": "in-progress",
      "priority": "high",
      "dueDate": "2024-01-15T00:00:00.000Z",
      "user": "60d5ec49f1b2c72b8c8e4f1a",
      "createdAt": "2023-12-01T10:30:00.000Z",
      "updatedAt": "2023-12-02T14:20:00.000Z"
    },
    {
      "_id": "60d5ec49f1b2c72b8c8e4f1c",
      "title": "Review code changes",
      "description": null,
      "status": "pending",
      "priority": "medium",
      "dueDate": null,
      "user": "60d5ec49f1b2c72b8c8e4f1a",
      "createdAt": "2023-12-01T11:00:00.000Z",
      "updatedAt": "2023-12-01T11:00:00.000Z"
    }
  ]
}
```

---

#### Get Single Task

Retrieve a specific task by ID.

**Endpoint:** `GET /tasks/:id`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "task": {
    "_id": "60d5ec49f1b2c72b8c8e4f1b",
    "title": "Complete project documentation",
    "description": "Write comprehensive API docs",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-01-15T00:00:00.000Z",
    "user": "60d5ec49f1b2c72b8c8e4f1a",
    "createdAt": "2023-12-01T10:30:00.000Z",
    "updatedAt": "2023-12-02T14:20:00.000Z"
  }
}
```

**Error Responses:**

404 - Task Not Found:
```json
{
  "success": false,
  "message": "Task not found"
}
```

403 - Not Authorized:
```json
{
  "success": false,
  "message": "Not authorized to access this task"
}
```

---

#### Create Task

Create a new task.

**Endpoint:** `POST /tasks`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description here",
  "status": "pending",
  "priority": "medium",
  "dueDate": "2024-01-20"
}
```

**Validation Rules:**
- `title`: Required, non-empty string
- `description`: Optional string
- `status`: Optional, one of: `pending`, `in-progress`, `completed` (default: `pending`)
- `priority`: Optional, one of: `low`, `medium`, `high` (default: `medium`)
- `dueDate`: Optional, valid ISO date format

**Success Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "_id": "60d5ec49f1b2c72b8c8e4f1d",
    "title": "New Task",
    "description": "Task description here",
    "status": "pending",
    "priority": "medium",
    "dueDate": "2024-01-20T00:00:00.000Z",
    "user": "60d5ec49f1b2c72b8c8e4f1a",
    "createdAt": "2023-12-03T09:15:00.000Z",
    "updatedAt": "2023-12-03T09:15:00.000Z"
  }
}
```

---

#### Update Task

Update an existing task.

**Endpoint:** `PUT /tasks/:id`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Task Title",
  "description": "Updated description",
  "status": "completed",
  "priority": "high",
  "dueDate": "2024-01-25"
}
```

**Note:** All fields are optional. Only include fields you want to update.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "task": {
    "_id": "60d5ec49f1b2c72b8c8e4f1d",
    "title": "Updated Task Title",
    "description": "Updated description",
    "status": "completed",
    "priority": "high",
    "dueDate": "2024-01-25T00:00:00.000Z",
    "user": "60d5ec49f1b2c72b8c8e4f1a",
    "createdAt": "2023-12-03T09:15:00.000Z",
    "updatedAt": "2023-12-03T10:30:00.000Z"
  }
}
```

---

#### Delete Task

Delete a task permanently.

**Endpoint:** `DELETE /tasks/:id`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Error Responses:**

404 - Task Not Found:
```json
{
  "success": false,
  "message": "Task not found"
}
```

403 - Not Authorized:
```json
{
  "success": false,
  "message": "Not authorized to delete this task"
}
```

---

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message description"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created successfully
- `400` - Bad request / Validation error
- `401` - Unauthorized / Not authenticated
- `403` - Forbidden / Not authorized
- `404` - Resource not found
- `500` - Internal server error

---

## Rate Limiting

Currently no rate limiting is implemented, but for production deployment consider:
- 100 requests per 15 minutes per IP for authentication endpoints
- 1000 requests per 15 minutes per IP for other endpoints

---

## CORS

CORS is enabled for all origins in development. For production, configure specific origins in the backend `server.js` file.

---

## Health Check

**Endpoint:** `GET /health`

**Access:** Public

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

## Tips for Frontend Integration

1. **Store JWT Token**: Save the token in localStorage or secure cookie
2. **Include Token in Headers**: Add `Authorization: Bearer <token>` to all protected requests
3. **Handle 401 Errors**: Redirect to login page on authentication errors
4. **Refresh Token**: Implement token refresh before expiration (optional enhancement)
5. **Loading States**: Show loading indicators during API calls
6. **Error Handling**: Display user-friendly error messages

---

## Example Usage (JavaScript/Axios)

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Login
const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    email,
    password
  });
  localStorage.setItem('token', response.data.token);
  return response.data;
};

// Get tasks with token
const getTasks = async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get(`${API_URL}/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

// Create task
const createTask = async (taskData) => {
  const token = localStorage.getItem('token');
  const response = await axios.post(`${API_URL}/tasks`, taskData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};
```

---

For questions or issues, please refer to the main README.md file.
