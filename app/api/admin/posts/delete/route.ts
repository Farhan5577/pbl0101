import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return Response.json({ message: "ID postingan diperlukan" }, { status: 400 });
    }

    await prisma.post.delete({
      where: { id: Number(id) },
    });

    return Response.json({ message: "Postingan berhasil dihapus" }, { status: 200 });
  } catch (error) {
    console.error("Error delete post:", error);
    return Response.json({ message: "Terjadi kesalahan di server" }, { status: 500 });
  }
}
