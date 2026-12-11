
# FemmeWorld

## Project Description
FemmeWorld is a social platform designed to give women a welcoming
space to share experiences, ask questions, and connect with others.

## Problem Statement
Women often need a supportive community where they can discuss
real-life experiences and exchange advice about topics such as
dating, careers, finances, and personal growth.

FemmeWorld provides a centralized platform for these conversations.

## Target Users
Women looking for a supportive online community to share experiences,
seek advice, and connect with others.

## Main Features
- Create community posts
- View posts from other users
- Edit existing posts
- Delete posts
- Browse posts by category
- Search and filter posts
- Responsive user interface

## Technologies Used
- React
- Vite
- JavaScript
- Node.js
- Express
- PostgreSQL
- pg
- REST API
- Git and GitHub

## Component Plan
List the reusable React components and their responsibilities.

## Database Structure
Document the database tables, columns, primary keys,
foreign keys, and relationships.

### Database Diagram
Add your database diagram here.

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/posts | Retrieve all posts |
| GET | /api/posts/:id | Retrieve one post |
| POST | /api/posts | Create a post |
| PUT | /api/posts/:id | Update a post |
| DELETE | /api/posts/:id | Delete a post |

## Project Setup

### Prerequisites
- Node.js
- npm
- PostgreSQL
- Git

### Clone the Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd femmespace
```

### Backend Setup
```bash
cd server
npm install
```

Create a .env file using the provided .env.example.

Add your database connection information.

Start the backend:
```bash
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
```

Create a .env file containing:
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

## Database Setup

### Create Database

Create a PostgreSQL database named `femmeworld`:

    createdb -U postgres femmeworld

If `createdb` is not available, the equivalent through psql:

    psql -U postgres -c "CREATE DATABASE femmeworld;"

Verify it exists:

    psql -U postgres -l

### Database Schema

Run schema.sql to create the three tables:

    psql -U postgres -d femmeworld -f database/schema.sql

The file drops any existing tables before recreating them, so it is safe to
run repeatedly. Confirm the tables were created:

    psql -U postgres -d femmeworld -c "\dt"

You should see `categories`, `posts`, and `comments`.

### Seed Data

Run seed.sql to insert the sample data:

    psql -U postgres -d femmeworld -f database/seed.sql

This inserts 6 categories, 14 posts, and 22 comments. It begins by truncating
the tables and resetting the id counters, so re-running it replaces the data
rather than duplicating it. Confirm the row counts:

    psql -U postgres -d femmeworld -c "SELECT COUNT(*) FROM posts;"

### Environment Variables

The server reads its configuration from `server/.env`, which is gitignored.
Copy `server/.env.example` to `server/.env` and fill in your own values.

| Variable | Purpose |
| --- | --- |
| `DB_HOST` | Hostname of the PostgreSQL server |
| `DB_PORT` | Port PostgreSQL listens on (default 5432) |
| `DB_USER` | PostgreSQL user to connect as |
| `DB_PASSWORD` | Password for that user |
| `DB_NAME` | Name of the database (femmeworld) |
| `PORT` | Port the Express server listens on |

## AI Usage Reflection

### How We Used AI
Explain how AI supported planning, development, debugging,
and documentation.

### What AI Helped Us Understand
Describe concepts that became clearer through AI assistance.

### Incorrect or Incomplete AI Responses
Provide an example of an AI-generated suggestion that
needed correction or improvement.

### How We Verified AI-Generated Code
Explain how the team reviewed, tested, and verified code.

### What We Can Explain Without AI
Describe the parts of the application the team understands
and can independently explain.

## Future Improvements
List potential future features and improvements.

## Contributors
List all team members and their project responsibilities.
