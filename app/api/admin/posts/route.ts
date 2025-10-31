import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Ambil semua postingan untuk dashboard admin
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });
    return Response.json(posts);
  } catch (error) {
    console.error("Error GET posts:", error);
    return Response.json({ message: "Gagal mengambil postingan" }, { status: 500 });
  }
}

// Hapus postingan
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return Response.json({ message: "ID tidak ditemukan" }, { status: 400 });
    }

    const deleted = await prisma.post.delete({
      where: { id: Number(id) },
    });

    return Response.json({ success: true, message: "Postingan dihapus" });
  } catch (error: any) {
    console.error("Error DELETE post:", error);
    return Response.json(
      { message: "Gagal menghapus postingan", error: error.message },
      { status: 500 }
    );
  }
}
