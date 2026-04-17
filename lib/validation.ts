// This file contains very small validation helpers.
// We keep validation simple on purpose because the goal is learning backend basics,
// not introducing a large validation library too early.

export type CreateTodoInput = {
  title: string;
  description?: string;
  completed?: boolean;
};

export type UpdateTodoInput = {
  title?: string;
  description?: string;
  completed?: boolean;
};

// A tiny helper that checks whether a value is a non-empty string after trimming spaces.
export function isNonEmptyString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

// Validation for creating a todo.
// "title" is required, because a todo without a title would not be very useful.
export function validateCreateTodo(body: unknown) {
  if (!body || typeof body !== "object") {
    return {
      isValid: false,
      error: "Request body must be a JSON object."
    };
  }

  const parsedBody = body as Record<string, unknown>;

  if (!isNonEmptyString(parsedBody.title)) {
    return {
      isValid: false,
      error: "Title is required and must not be empty."
    };
  }

  if (
    parsedBody.description !== undefined &&
    typeof parsedBody.description !== "string"
  ) {
    return {
      isValid: false,
      error: "Description must be a string when provided."
    };
  }

  if (
    parsedBody.completed !== undefined &&
    typeof parsedBody.completed !== "boolean"
  ) {
    return {
      isValid: false,
      error: "Completed must be a boolean when provided."
    };
  }

  // If validation passes, return a cleaned version of the data.
  return {
    isValid: true,
    data: {
      title: String(parsedBody.title).trim(),
      description:
        typeof parsedBody.description === "string"
          ? parsedBody.description.trim()
          : "",
      completed:
        typeof parsedBody.completed === "boolean" ? parsedBody.completed : false
    } as CreateTodoInput
  };
}

// Validation for updating a todo.
// This is different from create because update allows partial changes.
// For example, the client may only want to change "completed" from false to true.
export function validateUpdateTodo(body: unknown) {
  if (!body || typeof body !== "object") {
    return {
      isValid: false,
      error: "Request body must be a JSON object."
    };
  }

  const parsedBody = body as Record<string, unknown>;
  const hasAtLeastOneField =
    "title" in parsedBody || "description" in parsedBody || "completed" in parsedBody;

  if (!hasAtLeastOneField) {
    return {
      isValid: false,
      error: "Provide at least one field to update: title, description, or completed."
    };
  }

  if (parsedBody.title !== undefined && !isNonEmptyString(parsedBody.title)) {
    return {
      isValid: false,
      error: "Title must not be empty when provided."
    };
  }

  if (
    parsedBody.description !== undefined &&
    typeof parsedBody.description !== "string"
  ) {
    return {
      isValid: false,
      error: "Description must be a string when provided."
    };
  }

  if (
    parsedBody.completed !== undefined &&
    typeof parsedBody.completed !== "boolean"
  ) {
    return {
      isValid: false,
      error: "Completed must be a boolean when provided."
    };
  }

  const cleanedData: UpdateTodoInput = {};

  if (parsedBody.title !== undefined) {
    cleanedData.title = String(parsedBody.title).trim();
  }

  if (parsedBody.description !== undefined) {
    cleanedData.description = String(parsedBody.description).trim();
  }

  if (parsedBody.completed !== undefined) {
    cleanedData.completed = parsedBody.completed as boolean;
  }

  return {
    isValid: true,
    data: cleanedData
  };
}

// Route params come in as strings.
// For a URL like /api/todos/5, the "5" arrives as text, not as a number.
// This helper makes sure the ID is a valid positive integer before we use it.
export function parseTodoId(id: string) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    return {
      isValid: false,
      error: "Todo id must be a positive integer."
    };
  }

  return {
    isValid: true,
    data: numericId
  };
}

