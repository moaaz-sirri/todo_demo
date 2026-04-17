# Next.js Todo API Backend Tutorial

This project is a beginner-friendly backend tutorial built with:

- Next.js App Router
- TypeScript
- Prisma
- SQLite

The goal is not just to give you working code. The goal is to help you understand how a backend project is structured by reading real files with comments.

## Project Folder Tree

```text
todo_demo/
├── .env
├── .gitignore
├── README.md
├── app
│   ├── api
│   │   └── todos
│   │       ├── [id]
│   │       │   └── route.ts
│   │       └── route.ts
│   ├── layout.tsx
│   └── page.tsx
├── lib
│   ├── api-response.ts
│   ├── prisma.ts
│   └── validation.ts
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── prisma
│   ├── schema.prisma
│   └── seed.ts
└── tsconfig.json
```

## What Each Main Part Does

### `app/api`

This is where Next.js App Router route handlers live.

- `app/api/todos/route.ts` handles the todos collection
- `app/api/todos/[id]/route.ts` handles a single todo by id

### `lib`

This folder holds shared backend helpers.

- `lib/prisma.ts` creates and shares the Prisma client
- `lib/validation.ts` contains small validation helpers
- `lib/api-response.ts` keeps JSON response shapes consistent

### `prisma`

This folder contains Prisma database files.

- `schema.prisma` defines the database structure
- `seed.ts` inserts sample data

## How To Run The Project

1. Install dependencies:

```bash
npm install
```

2. Generate the Prisma client:

```bash
npm run prisma:generate
```

3. Create the SQLite database and run the first migration:

```bash
npm run prisma:migrate
```

4. Seed the database with sample todos:

```bash
npm run db:seed
```

5. Start the development server:

```bash
npm run dev
```

6. Open:

- `http://localhost:3000`
- `http://localhost:3000/api/todos`

## API Endpoints

### `GET /api/todos`

Fetch all todos.

### `POST /api/todos`

Create a new todo.

Example JSON body:

```json
{
  "title": "Study Next.js backend",
  "description": "Read route handlers and Prisma code",
  "completed": false
}
```

### `GET /api/todos/:id`

Fetch one todo by id.

Example:

```text
GET /api/todos/1
```

### `PUT /api/todos/:id`

Update a todo by id.

Example JSON body:

```json
{
  "title": "Study backend deeply",
  "completed": true
}
```

### `DELETE /api/todos/:id`

Delete a todo by id.

## Testing With curl

### 1. Get all todos

```bash
curl http://localhost:3000/api/todos
```

### 2. Create a new todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write my first backend API",
    "description": "Practice POST requests",
    "completed": false
  }'
```

### 3. Get one todo by id

```bash
curl http://localhost:3000/api/todos/1
```

### 4. Update a todo

```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write and understand my first backend API",
    "completed": true
  }'
```

### 5. Delete a todo

```bash
curl -X DELETE http://localhost:3000/api/todos/1
```

### 6. Test invalid input

This should return `400 Bad Request` because title is empty:

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "   "
  }'
```

### 7. Test missing record

This should return `404 Not Found` if the todo does not exist:

```bash
curl http://localhost:3000/api/todos/9999
```

## Request Flow In Simple Terms

Here is the full backend flow in plain language:

1. A request comes in, for example `GET /api/todos`.
2. Next.js checks the `app/api` folder and finds the matching route handler.
3. The route handler function runs.
4. If needed, the route reads JSON from the request body.
5. The route validates the input so bad data does not go into the database.
6. The route uses Prisma to talk to SQLite.
7. Prisma runs the database query.
8. The result comes back to the route handler.
9. The route returns a JSON response to the client.

## Why Prisma Is Separated Into `lib/prisma.ts`

We do this for two reasons:

1. Reuse: every route can import the same Prisma client.
2. Stability in development: Next.js hot reload can recreate files often, so sharing one client helps avoid too many connections.

## Example Response Shape

Successful response:

```json
{
  "success": true,
  "message": "Todos fetched successfully.",
  "data": [
    {
      "id": 1,
      "title": "Learn what a route handler does",
      "description": "Read app/api/todos/route.ts carefully and follow the comments.",
      "completed": false,
      "createdAt": "2026-04-18T00:00:00.000Z",
      "updatedAt": "2026-04-18T00:00:00.000Z"
    }
  ]
}
```

Error response:

```json
{
  "success": false,
  "message": "Invalid request data.",
  "error": "Title is required and must not be empty."
}
```

## How This Can Grow Into A CMS-Like Project

This project is intentionally small, but the same ideas scale into larger systems.

You could grow it step by step like this:

1. Add more models in Prisma, such as `User`, `Post`, `Category`, and `Comment`.
2. Add relationships between models, for example one user has many posts.
3. Add authentication so only logged-in users can create or edit content.
4. Add authorization rules, such as admin-only delete actions.
5. Add pagination, filtering, and search to list endpoints.
6. Add file uploads for images or documents.
7. Add validation libraries later, such as Zod, once the core backend concepts are comfortable.
8. Add a frontend admin dashboard to manage content visually.

At that point, your todo backend becomes a small but real foundation for a CMS-style application.

