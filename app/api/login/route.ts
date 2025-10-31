import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Validasi input
    if (!email || !password) {
      return Response.json(
        { message: "Email dan password wajib diisi" },
        { status: 400 }
      );
    }


    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return Response.json(
        { message: "Email tidak ditemukan" },
        { status: 404 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return Response.json(
        { message: "Password salah" },
        { status: 401 }
      );
    }


    return Response.json(
      {
        success: true,
        message: `Selamat datang, ${user.username}!`,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error saat login:", error);
    return Response.json(
      { message: "Terjadi kesalahan di server" },
      { status: 500 }
    );
  }
}
