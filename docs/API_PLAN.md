# FemmeWorld — API Plan

**Status:** Draft — Pending Team Review
**Architecture:** REST API
**Backend:** Node.js and Express
**Database:** PostgreSQL
**Base URL:** http://localhost:5001/api

## 1. Purpose

This document establishes the shared API contract between
the frontend, backend, and database for FemmeWorld.

FemmeWorld is a women-centered community discussion platform
that allows users to share experiences, browse categories,
and participate in conversations.

All developers must agree on endpoint definitions, field
names, validation rules, and response structures before
implementing their assigned features.

## 2. API Endpoints

| Method | Endpoint                | Purpose              | Success Status |
| ------ | ----------------------- | -------------------- | -------------- |
| GET    | /api/health             | Verify server status | 200            |
| GET    | /api/categories         | Retrieve categories  | 200            |
| GET    | /api/posts              | Retrieve all posts   | 200            |
| GET    | /api/posts/:id          | Retrieve one post    | 200            |
| POST   | /api/posts              | Create a post        | 201            |
| PUT    | /api/posts/:id          | Update a post        | 200            |
| DELETE | /api/posts/:id          | Delete a post        | 204            |
| GET    | /api/posts/:id/comments | Retrieve comments    | 200            |
| POST   | /api/posts/:id/comments | Create a comment     | 201            |
| PUT    | /api/comments/:id       | Update a comment     | 200            |
| DELETE | /api/comments/:id       | Delete a comment     | 204            |

## 3. Data Structures

### Category Object

```json
{
  "id": 1,
  "name": "Good Dates",
  "description": "Share positive dating experiences."
}
```

### Post Object

```json
{
  "id": 1,
  "category_id": 1,
  "category_name": "Good Dates",
  "title": "My best first date",
  "content": "I wanted to share my experience.",
  "author": "Anonymous",
  "is_anonymous": true,
  "comment_count": 3,
  "created_at": "2026-12-09T19:00:00Z",
  "updated_at": "2026-12-09T19:00:00Z"
}
```

### Comment Object

```json
{
  "id": 1,
  "post_id": 1,
  "content": "Thank you for sharing your experience!",
  "author": "GirlTalk101",
  "is_anonymous": false,
  "created_at": "2026-12-09T19:05:00Z",
  "updated_at": "2026-12-09T19:05:00Z"
}
```

### Standard Error Object

```json
{
  "error": "Post not found"
}
```

All examples contain fictional demonstration data.

## 4. Endpoint Specifications

### GET /api/health

Purpose: Verify that the Express server is running.

Request body: None.

Success response: 200 OK

```json
{
  "status": "ok",
  "message": "FemmeWorld API is running"
}
```

This endpoint verifies server availability only.
It does not verify the database connection.

### GET /api/categories

Purpose: Retrieve all available community categories.

Request body: None.

Success response: 200 OK

```json
[
  {
    "id": 1,
    "name": "Good Dates",
    "description": "Share positive dating experiences."
  },
  {
    "id": 2,
    "name": "Ick Dates",
    "description": "Share awkward dating experiences."
  }
]
```

Error responses:

- 500: Unable to retrieve categories.

### GET /api/posts

Purpose: Retrieve all community posts.

Request body: None.

Optional query parameters:

| Parameter   | Type    | Purpose                        |
| ----------- | ------- | ------------------------------ |
| category_id | Integer | Filter posts by category       |
| search      | String  | Search post titles and content |
| sort        | String  | Sort by newest or oldest       |

Example request:

GET /api/posts?category_id=2&search=dating&sort=newest

Success response: 200 OK

Returns an array of post objects.

Returns an empty array when no posts match.

Error responses:

- 400: Invalid query parameters.
- 500: Unable to retrieve posts.

### GET /api/posts/:id

Purpose: Retrieve an individual post.

Request body: None.

Success response: 200 OK

Returns one post object.

Error responses:

- 400: Invalid post ID.
- 404: Post not found.
- 500: Unable to retrieve post.

### POST /api/posts

Purpose: Create a new community post.

Request body:

```json
{
  "category_id": 1,
  "title": "My first good date in months",
  "content": "I wanted to share my experience.",
  "author": "GirlTalk101",
  "is_anonymous": true
}
```

Success response: 201 Created

Returns the newly created post object.

Error responses:

- 400: Missing or invalid required fields.
- 400: Category does not exist.
- 500: Unable to create post.

### PUT /api/posts/:id

Purpose: Update an existing post.

Request body:

```json
{
  "category_id": 1,
  "title": "Updated dating experience",
  "content": "I wanted to add more context.",
  "author": "GirlTalk101",
  "is_anonymous": true
}
```

Success response: 200 OK

Returns the updated post object.

Error responses:

- 400: Invalid ID or request body.
- 400: Category does not exist.
- 404: Post not found.
- 500: Unable to update post.

### DELETE /api/posts/:id

Purpose: Delete a post and its associated comments.

Request body: None.

Success response: 204 No Content

No response body is returned.

Error responses:

- 400: Invalid post ID.
- 404: Post not found.
- 500: Unable to delete post.

### GET /api/posts/:id/comments

Purpose: Retrieve all comments associated with a post.

Request body: None.

Success response: 200 OK

Returns an array of comment objects.

Returns an empty array when an existing post has no comments.

Error responses:

- 400: Invalid post ID.
- 404: Parent post not found.
- 500: Unable to retrieve comments.

### POST /api/posts/:id/comments

Purpose: Create a comment on an existing post.

Request body:

```json
{
  "content": "Thank you for sharing!",
  "author": "GirlTalk101",
  "is_anonymous": false
}
```

Success response: 201 Created

Returns the newly created comment object.

Error responses:

- 400: Invalid ID or missing required fields.
- 404: Parent post not found.
- 500: Unable to create comment.

### PUT /api/comments/:id

Purpose: Update an existing comment.

Request body:

```json
{
  "content": "Updated comment content.",
  "author": "GirlTalk101",
  "is_anonymous": false
}
```

Success response: 200 OK

Returns the updated comment object.

Error responses:

- 400: Invalid ID or request body.
- 404: Comment not found.
- 500: Unable to update comment.

### DELETE /api/comments/:id

Purpose: Delete an existing comment.

Request body: None.

Success response: 204 No Content

No response body is returned.

Error responses:

- 400: Invalid comment ID.
- 404: Comment not found.
- 500: Unable to delete comment.

## 5. Validation Rules

| Field           | Validation                             |
| --------------- | -------------------------------------- |
| title           | Required, 1-150 characters             |
| Post content    | Required, 1-5000 characters            |
| Comment content | Required, 1-1000 characters            |
| author          | Required, 1-50 characters              |
| category_id     | Positive integer and existing category |
| post_id         | Positive integer and existing post     |
| is_anonymous    | Boolean, defaults to false on creation |
| sort            | newest or oldest                       |
| created_at      | Generated by database                  |
| updated_at      | Updated when a record is modified      |

String inputs must be trimmed before validation.

PUT requests must contain all editable fields.

The frontend and backend must enforce consistent validation.

## 6. HTTP Status Codes

| Status | Meaning                       |
| ------ | ----------------------------- |
| 200    | Successful request            |
| 201    | Resource successfully created |
| 204    | Resource successfully deleted |
| 400    | Invalid request               |
| 404    | Requested resource not found  |
| 500    | Internal server error         |

All error responses should follow this format:

```json
{
  "error": "Readable error message"
}
```

The frontend must not attempt to parse a JSON response
when the API returns status 204.

## 7. Search and Filtering

The GET /api/posts endpoint will support:

- Keyword search using post titles and content.
- Filtering by category ID.
- Sorting by newest or oldest posts.

Search and filtering will be performed through PostgreSQL
queries on the backend rather than exclusively through React.

The default post sorting order will be newest first.

## 8. Database Relationships

The proposed database contains three related tables:

- categories
- posts
- comments

Relationships:

- One category can contain many posts.
- One post can contain many comments.
- Each post belongs to one category.
- Each comment belongs to one post.

Deleting a post should remove its associated comments
through a cascading foreign key relationship.

Post retrieval queries will use a SQL JOIN to retrieve
category information alongside post records.

The final column names and constraints must match schema.sql.

## 9. Security and Error Handling

- All database communication must go through Express.
- SQL queries containing user input must be parameterized.
- Sort options must be validated against allowed values.
- Database credentials must use environment variables.
- Actual .env files must never be committed to GitHub.
- Server errors must not expose credentials or SQL details.
- All backend endpoints must validate incoming data.
- Public responses must display anonymous authors as
  "Anonymous" without exposing their original display names.
- Use fictional content during development and testing.

Authentication and authorization are outside the initial
project scope.

Edit and delete operations are demonstration functionality
and do not enforce authenticated ownership.

This prototype is not intended for public use with real
personal or sensitive information.

## 10. Development Configuration

| Service            | Configuration         |
| ------------------ | --------------------- |
| Frontend           | http://localhost:5173 |
| Backend            | http://localhost:5001 |
| PostgreSQL         | Port 5432             |
| Module system      | ES Modules            |
| Package manager    | npm                   |
| Frontend directory | client/               |
| Backend directory  | server/               |
| Database directory | database/             |

Frontend requests should use relative API paths:

```javascript
fetch("/api/posts");
```

The Vite development proxy forwards these requests
to the Express backend on port 5001.

## 11. Team Approval

Before implementation, all developers must review:

- API endpoint names.
- Request body structures.
- Response object structures.
- Database column names.
- Validation requirements.
- Error response formats.
- Anonymous posting behavior.

Any changes to the approved API contract must be
communicated to all developers.

### Approval Checklist

- [ ] Dev A — API plan reviewed
- [ ] Dev B — Database compatibility confirmed
- [ ] Dev C — Frontend compatibility confirmed
