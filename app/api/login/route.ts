import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return Response.json({ message: "Email dan password wajib diisi" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || user.password !== password) {
      return Response.json({ message: "Email atau password salah" }, { status: 401 });
    }

    return Response.json({ message: `Selamat datang, ${user.username}!` }, { status: 200 });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Terjadi kesalahan di server" }, { status: 500 });
  }
}
