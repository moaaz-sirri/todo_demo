import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api-response";
import { parseTodoId, validateUpdateTodo } from "@/lib/validation";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// This file handles requests for a single todo item:
// /api/todos/[id]
//
// In REST-style APIs:
// - GET    /api/todos/1 -> get one todo by id
// - PUT    /api/todos/1 -> update one todo
// - DELETE /api/todos/1 -> delete one todo

// GET /api/todos/[id]
export async function GET(_request: Request, context: RouteContext) {
  try {
    // In App Router route handlers, dynamic params are provided through context.
    // We await context.params because in current Next.js typing this can be async.
    const { id } = await context.params;
    const parsedId = parseTodoId(id);

    if (!parsedId.isValid) {
      return errorResponse({
        message: "Invalid todo id.",
        error: parsedId.error,
        status: 400
      });
    }

    const todo = await prisma.todo.findUnique({
      where: {
        id: parsedId.data
      }
    });

    // If Prisma returns null, it means no matching row was found in the database.
    if (!todo) {
      return errorResponse({
        message: "Todo not found.",
        error: `No todo exists with id ${parsedId.data}.`,
        status: 404
      });
    }

    return successResponse({
      message: "Todo fetched successfully.",
      data: todo,
      status: 200
    });
  } catch (error) {
    console.error("Error while fetching todo by id:", error);

    return errorResponse({
      message: "Failed to fetch todo.",
      error: "Internal server error.",
      status: 500
    });
  }
}

// PUT /api/todos/[id]
export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const parsedId = parseTodoId(id);

    if (!parsedId.isValid) {
      return errorResponse({
        message: "Invalid todo id.",
        error: parsedId.error,
        status: 400
      });
    }

    const body = await request.json();
    const validationResult = validateUpdateTodo(body);

    if (!validationResult.isValid) {
      return errorResponse({
        message: "Invalid request data.",
        error: validationResult.error,
        status: 400
      });
    }

    // Before updating, we first check whether the todo exists.
    // This gives us a clean 404 response instead of a more confusing generic error.
    const existingTodo = await prisma.todo.findUnique({
      where: {
        id: parsedId.data
      }
    });

    if (!existingTodo) {
      return errorResponse({
        message: "Todo not found.",
        error: `No todo exists with id ${parsedId.data}.`,
        status: 404
      });
    }

    const updatedTodo = await prisma.todo.update({
      where: {
        id: parsedId.data
      },
      data: validationResult.data
    });

    return successResponse({
      message: "Todo updated successfully.",
      data: updatedTodo,
      status: 200
    });
  } catch (error) {
    console.error("Error while updating todo:", error);

    if (error instanceof SyntaxError) {
      return errorResponse({
        message: "Failed to update todo.",
        error: "Request body must contain valid JSON.",
        status: 400
      });
    }

    return errorResponse({
      message: "Failed to update todo.",
      error: "Internal server error.",
      status: 500
    });
  }
}

// DELETE /api/todos/[id]
export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const parsedId = parseTodoId(id);

    if (!parsedId.isValid) {
      return errorResponse({
        message: "Invalid todo id.",
        error: parsedId.error,
        status: 400
      });
    }

    const existingTodo = await prisma.todo.findUnique({
      where: {
        id: parsedId.data
      }
    });

    if (!existingTodo) {
      return errorResponse({
        message: "Todo not found.",
        error: `No todo exists with id ${parsedId.data}.`,
        status: 404
      });
    }

    await prisma.todo.delete({
      where: {
        id: parsedId.data
      }
    });

    return successResponse({
      message: "Todo deleted successfully.",
      data: {
        id: parsedId.data
      },
      status: 200
    });
  } catch (error) {
    console.error("Error while deleting todo:", error);

    return errorResponse({
      message: "Failed to delete todo.",
      error: "Internal server error.",
      status: 500
    });
  }
}
