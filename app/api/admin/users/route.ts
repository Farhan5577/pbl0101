import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET semua user
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    return Response.json(users);
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Gagal mengambil daftar user" }, { status: 500 });
  }
}

// DELETE user
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return Response.json({ message: "ID user tidak ditemukan" }, { status: 400 });
    }

    await prisma.user.delete({ where: { id } });
    return Response.json({ message: "User berhasil dihapus" });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Gagal menghapus user" }, { status: 500 });
  }
}
