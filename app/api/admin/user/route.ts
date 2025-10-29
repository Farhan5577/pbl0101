import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
  const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
  return Response.json(users);
}
