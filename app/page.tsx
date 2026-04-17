// This page is not the main focus of the project.
// It exists only to give you a quick browser page so you know the app is running.
// The real learning target is inside app/api.
export default function HomePage() {
  return (
    <main>
      <h1>Todo API Backend Tutorial</h1>
      <p>This project is focused on backend learning with Next.js App Router.</p>
      <p>Try these API routes:</p>
      <ul>
        <li>
          <code>GET /api/todos</code>
        </li>
        <li>
          <code>POST /api/todos</code>
        </li>
        <li>
          <code>GET /api/todos/1</code>
        </li>
        <li>
          <code>PUT /api/todos/1</code>
        </li>
        <li>
          <code>DELETE /api/todos/1</code>
        </li>
      </ul>
    </main>
  );
}

