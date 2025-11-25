import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { title, content, userId } = await req.json();

    if (!title || !content || !userId) {
      return Response.json({ message: "Data tidak lengkap" }, { status: 400 });
    }

    const newPost = await prisma.post.create({
      data: {
        title,
        content,
        authorId: userId,
      },
    });

    return Response.json({
      message: "Postingan berhasil dibuat!",
      post: newPost,
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Gagal membuat postingan" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });

    return Response.json(posts);
  } catch (error) {
    console.error("Error saat GET /api/posts:", error);
    return Response.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}
