# API Documentation - Neighborhood Food Sharing App

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Auth Routes (`/api/auth`)

### Register User
**POST** `/api/auth/register`

Request Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "location": {
    "type": "Point",
    "coordinates": [-73.935242, 40.730610]
  },
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

Response:
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    ...
  }
}
```

### Login User
**POST** `/api/auth/login`

Request Body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
**GET** `/api/auth/me`

Headers: `Authorization: Bearer <token>`

### Update Profile
**PUT** `/api/auth/profile`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "name": "John Updated",
  "bio": "Food sharing enthusiast",
  "phone": "+1234567890"
}
```

---

## Food Post Routes (`/api/posts`)

### Create Food Post
**POST** `/api/posts`

Headers: 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

Form Data:
```
title: Fresh Homemade Pizza
description: Two large pizzas with various toppings
foodType: Cooked Meal
quantity: 2 pizzas
expiryTime: 2024-02-01T20:00:00
pickupLocation: {"type":"Point","coordinates":[-73.935242,40.730610]}
allergenInfo: Contains gluten, dairy
images: [file1, file2]
hygieneChecklist: {"freshFood":true,"properStorage":true}
```

### Get All Posts
**GET** `/api/posts`

Query Parameters:
- `status` - Filter by status (available, requested, completed)
- `foodType` - Filter by food type
- `longitude` - User longitude for nearby search
- `latitude` - User latitude for nearby search
- `radius` - Search radius in km (default: 10)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

Example:
```
GET /api/posts?longitude=-73.935242&latitude=40.730610&radius=10&page=1&limit=10
```

### Get Post by ID
**GET** `/api/posts/:id`

### Update Post
**PUT** `/api/posts/:id`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "title": "Updated Title",
  "quantity": "3 pizzas",
  "status": "available"
}
```

### Delete Post
**DELETE** `/api/posts/:id`

Headers: `Authorization: Bearer <token>`

### Get My Posts
**GET** `/api/posts/my/posts`

Headers: `Authorization: Bearer <token>`

### Search Posts
**GET** `/api/posts/search`

Query Parameters:
- `q` - Search query
- `page` - Page number
- `limit` - Items per page

---

## Request Routes (`/api/requests`)

### Create Request
**POST** `/api/requests/:postId`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "message": "I would like to pick up this food",
  "pickupTime": "2024-01-31T18:00:00"
}
```

### Get Received Requests (Donor)
**GET** `/api/requests/received`

Headers: `Authorization: Bearer <token>`

### Get Sent Requests (Requester)
**GET** `/api/requests/sent`

Headers: `Authorization: Bearer <token>`

### Accept Request
**PUT** `/api/requests/:id/accept`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "responseMessage": "Please come at 6 PM. Looking forward to it!"
}
```

### Reject Request
**PUT** `/api/requests/:id/reject`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "responseMessage": "Sorry, already accepted another request"
}
```

### Confirm Pickup
**PUT** `/api/requests/:id/confirm`

Headers: `Authorization: Bearer <token>`

### Cancel Request
**DELETE** `/api/requests/:id`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "reason": "Changed my mind"
}
```

---

## Review Routes (`/api/reviews`)

### Create Review
**POST** `/api/reviews/:requestId`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "rating": 5,
  "comment": "Great food and friendly donor!"
}
```

### Get User Reviews
**GET** `/api/reviews/user/:userId`

Query Parameters:
- `page` - Page number
- `limit` - Items per page

### Get My Reviews
**GET** `/api/reviews/my-reviews`

Headers: `Authorization: Bearer <token>`

### Update Review
**PUT** `/api/reviews/:id`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "rating": 4,
  "comment": "Updated comment"
}
```

### Delete Review
**DELETE** `/api/reviews/:id`

Headers: `Authorization: Bearer <token>`

### Report Review
**PUT** `/api/reviews/:id/report`

Headers: `Authorization: Bearer <token>`

---

## User Routes (`/api/users`)

### Get User Profile
**GET** `/api/users/:id`

### Update Avatar
**PUT** `/api/users/avatar`

Headers: 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

Form Data:
```
avatar: [image file]
```

### Get Nearby Users
**GET** `/api/users/nearby`

Headers: `Authorization: Bearer <token>`

Query Parameters:
- `longitude` - User longitude
- `latitude` - User latitude
- `radius` - Search radius in km

### Get Donation History
**GET** `/api/users/donations`

Headers: `Authorization: Bearer <token>`

### Get Received History
**GET** `/api/users/received`

Headers: `Authorization: Bearer <token>`

---

## Admin Routes (`/api/admin`)

**Note:** All admin routes require admin role.

### Get Admin Stats
**GET** `/api/admin/stats`

Headers: `Authorization: Bearer <token>`

Response:
```json
{
  "success": true,
  "stats": {
    "users": {
      "total": 100,
      "active": 95,
      "banned": 5
    },
    "posts": {
      "total": 200,
      "active": 50,
      "completed": 140
    },
    ...
  }
}
```

### Get All Users
**GET** `/api/admin/users`

Headers: `Authorization: Bearer <token>`

Query Parameters:
- `page` - Page number
- `limit` - Items per page
- `search` - Search by name or email
- `status` - Filter by status (active, banned, inactive)

### Get All Posts
**GET** `/api/admin/posts`

Headers: `Authorization: Bearer <token>`

Query Parameters:
- `page` - Page number
- `limit` - Items per page
- `status` - Filter by status
- `reported` - Filter reported posts (true/false)

### Ban/Unban User
**PUT** `/api/admin/users/:id/ban`

Headers: `Authorization: Bearer <token>`

### Delete User
**DELETE** `/api/admin/users/:id`

Headers: `Authorization: Bearer <token>`

### Remove Post
**DELETE** `/api/admin/posts/:id`

Headers: `Authorization: Bearer <token>`

### Get Reported Content
**GET** `/api/admin/reported`

Headers: `Authorization: Bearer <token>`

### Hide/Unhide Review
**PUT** `/api/admin/reviews/:id/hide`

Headers: `Authorization: Bearer <token>`

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": ["Optional array of validation errors"]
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## WebSocket Events

Connect to: `http://localhost:5000`

### Client to Server Events

**join** - Join user room
```javascript
socket.emit('join', userId);
```

### Server to Client Events

**newPost** - New food post created
```javascript
socket.on('newPost', (post) => {
  // Handle new post
});
```

**newRequest** - New request received
```javascript
socket.on('newRequest', ({ request, message }) => {
  // Handle new request
});
```

**requestAccepted** - Request accepted
```javascript
socket.on('requestAccepted', ({ request, message }) => {
  // Handle accepted request
});
```

**requestRejected** - Request rejected
```javascript
socket.on('requestRejected', ({ request, message }) => {
  // Handle rejected request
});
```

**pickupConfirmed** - Pickup confirmed
```javascript
socket.on('pickupConfirmed', ({ request, message }) => {
  // Handle pickup confirmation
});
```

**requestCancelled** - Request cancelled
```javascript
socket.on('requestCancelled', ({ request, message }) => {
  // Handle cancelled request
});
```

---

## Rate Limiting

**Recommended for production:**
- Auth endpoints: 5 requests per minute
- API endpoints: 100 requests per minute
- Upload endpoints: 10 requests per minute

---

For more information or support, please refer to the main README.md or create an issue on GitHub.
