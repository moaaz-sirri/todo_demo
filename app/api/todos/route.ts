import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api-response";
import { validateCreateTodo } from "@/lib/validation";

// This file handles requests for the collection route: /api/todos
//
// In REST-style APIs:
// - GET /api/todos     -> get all todos
// - POST /api/todos    -> create a new todo

// GET /api/todos
// This function runs when someone makes a GET request to /api/todos.
export async function GET() {
  try {
    // We use "await" because database work takes time.
    // Prisma returns a Promise, and "await" pauses this function until the
    // database query finishes and the result is ready.
    const todos = await prisma.todo.findMany({
      // Order by newest first so recent items appear at the top.
      orderBy: {
        createdAt: "desc"
      }
    });

    return successResponse({
      message: "Todos fetched successfully.",
      data: todos,
      status: 200
    });
  } catch (error) {
    // If something unexpected happens, we do not want the server to crash silently.
    // Instead, we return a clear JSON error response.
    console.error("Error while fetching todos:", error);

    return errorResponse({
      message: "Failed to fetch todos.",
      error: "Internal server error.",
      status: 500
    });
  }
}

// POST /api/todos
// This function runs when someone sends JSON data to create a new todo.
export async function POST(request: Request) {
  try {
    // request.json() reads the incoming request body and parses it as JSON.
    // We await it because reading the body is asynchronous.
    const body = await request.json();

    const validationResult = validateCreateTodo(body);

    if (!validationResult.isValid) {
      return errorResponse({
        message: "Invalid request data.",
        error: validationResult.error,
        status: 400
      });
    }

    // Now that we know the input is valid, we can safely create a record.
    const newTodo = await prisma.todo.create({
      data: validationResult.data
    });

    // 201 means "Created", which is the correct HTTP status for successful creation.
    return successResponse({
      message: "Todo created successfully.",
      data: newTodo,
      status: 201
    });
  } catch (error) {
    console.error("Error while creating todo:", error);

    // If request.json() fails because the client sent broken JSON,
    // JavaScript commonly throws a SyntaxError.
    if (error instanceof SyntaxError) {
      return errorResponse({
        message: "Failed to create todo.",
        error: "Request body must contain valid JSON.",
        status: 400
      });
    }

    return errorResponse({
      message: "Failed to create todo.",
      error: "Internal server error.",
      status: 500
    });
  }
}
