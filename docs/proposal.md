# FemmeWorld — Project Proposal

## What

FemmeWorld is a social platform that gives women a welcoming space to share
experiences, ask questions, and connect with others. Users publish posts
organised under categories, and other users respond in comments. The
application is a React front end talking to an Express REST API backed by
PostgreSQL.

## Problem

Women often need a supportive community where they can discuss real-life
experiences and exchange advice about topics such as dating, careers,
finances, and personal growth. Existing social platforms are broad and
general-purpose: conversations are scattered across unrelated feeds, and
there is no single place organised around these topics. FemmeWorld provides
a centralised platform where posts are grouped into clearly named categories,
so a user looking for career advice lands in a feed of career advice rather
than a mixed timeline.

## Target User

Women looking for a supportive online community to share experiences, seek
advice, and connect with others. This includes people asking questions — how
to negotiate a salary, where to start with investing, how to find a therapist
— and people answering them from their own experience. No account or login is
required in this version; a post or comment carries a display name.

## Information Managed

The application stores three kinds of information.

**Categories** are fixed reference data, set up when the database is seeded
rather than created by users. Each category has an id, a unique name, a short
description, and a created timestamp. Categories are the top of the hierarchy:
every post belongs to exactly one of them.

**Posts** are the main user-created content. Each post has an id, a title, a
body, the display name of the person who wrote it, the id of the category it
belongs to, and created and updated timestamps. A post belongs to exactly one
category, and a category can hold many posts. Deleting a category removes its
posts.

**Comments** are user-created replies. Each comment has an id, a body, the
display name of the person who wrote it, the id of the post it replies to, and
a created timestamp. A comment belongs to exactly one post, and a post can
hold many comments. Deleting a post removes its comments.

The relationships are therefore: one category to many posts, and one post to
many comments.

## CRUD Operations

The API exposes the following operations over those tables.

| Operation | Route | Effect |
| --- | --- | --- |
| Create | POST /api/posts | Inserts a new row in `posts` |
| Read | GET /api/posts | Selects all rows from `posts`, joined to their category |
| Read | GET /api/posts/:id | Selects one row from `posts`, joined to its category |
| Read | GET /api/categories | Selects all rows from `categories` |
| Update | PUT /api/posts/:id | Updates the title, body, or category of one existing post |
| Delete | DELETE /api/posts/:id | Deletes one post; its comments are removed by the foreign key's cascade |

Creating, reading, updating, and deleting posts are the four core CRUD
operations. Comments are created and read as part of the post they belong to
and are removed when that post is deleted. Categories are read-only through
the API, since they are fixed reference data rather than user content.
