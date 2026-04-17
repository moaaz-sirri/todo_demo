import { PrismaClient } from "@prisma/client";

// We create a Prisma client here specifically for the seed script.
// This is separate from lib/prisma.ts because this script runs directly with Node/tsx,
// not through the Next.js app.
const prisma = new PrismaClient();

async function main() {
  // deleteMany clears existing todos so repeated seeding stays predictable.
  // This is helpful in a tutorial project.
  await prisma.todo.deleteMany();

  await prisma.todo.createMany({
    data: [
      {
        title: "Learn what a route handler does",
        description: "Read app/api/todos/route.ts carefully and follow the comments.",
        completed: false
      },
      {
        title: "Understand Prisma basics",
        description: "Read lib/prisma.ts and prisma/schema.prisma.",
        completed: false
      },
      {
        title: "Test the API with curl",
        description: "Use the commands from the README to practice CRUD requests.",
        completed: true
      }
    ]
  });

  console.log("Database seeded with sample todos.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    // Disconnecting cleanly is important in scripts so the process can exit properly.
    await prisma.$disconnect();
  });

