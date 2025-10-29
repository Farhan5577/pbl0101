import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();

    // validasi sederhana
    if (!username || !email || !password) {
      return Response.json({ message: "Data tidak lengkap" }, { status: 400 });
    }

    // cek kalau email sudah terdaftar
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return Response.json(
        { message: "Email sudah terdaftar" },
        { status: 400 }
      );
    }

    // simpan user baru
    const newUser = await prisma.user.create({
      data: { username, email, password },
    });

    return Response.json(
      { message: `User ${newUser.username} berhasil didaftarkan!` },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Terjadi kesalahan di server" },
      { status: 500 }
    );
  }
}
