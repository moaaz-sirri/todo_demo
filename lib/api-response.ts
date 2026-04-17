import { NextResponse } from "next/server";

// This file gives us a small, consistent response shape.
// Keeping the JSON format predictable is helpful for frontend code and for learning.
//
// Every API response will try to follow this structure:
// {
//   success: boolean,
//   message: string,
//   data?: ...
//   error?: ...
// }

type ApiResponseOptions = {
  message: string;
  data?: unknown;
  error?: unknown;
  status?: number;
};

// A helper for successful responses.
// We return NextResponse.json because route handlers in Next.js commonly use it
// to send JSON with the correct headers automatically.
export function successResponse({
  message,
  data,
  status = 200
}: ApiResponseOptions) {
  return NextResponse.json(
    {
      success: true,
      message,
      data
    },
    { status }
  );
}

// A helper for error responses.
// Keeping this in one place avoids repeating the same JSON format in every route.
export function errorResponse({
  message,
  error,
  status = 500
}: ApiResponseOptions) {
  return NextResponse.json(
    {
      success: false,
      message,
      error
    },
    { status }
  );
}

