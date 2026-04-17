import { PrismaClient } from "@prisma/client";

// Why does this file exist?
// We create PrismaClient in one shared place so the whole app can reuse it.
//
// Why is that helpful?
// In development, Next.js reloads files often. If we created a brand new
// PrismaClient every time a file reloads, we could accidentally create too many
// database connections. For SQLite this is less dramatic than for larger
// databases, but it is still a best practice to share one client instance.
//
// We add the client to the global object in development so it survives reloads.
// "globalThis" is JavaScript's standard way to access the global scope.
const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

// Reuse the existing Prisma client if one already exists.
// Otherwise, create a new one.
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // This log option is useful for learning because it prints the SQL queries
    // Prisma sends to the database while the app is running in development.
    log: ["query", "error", "warn"]
  });

// In production, files are not hot-reloaded the same way, so this pattern is
// mostly important for development. We only write to the global object when we
// are not in production.
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

