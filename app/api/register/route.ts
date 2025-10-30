import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password, username } = await req.json();

    if (!email || !password || !username) {
      return Response.json({ message: "Semua field wajib diisi" }, { status: 400 });
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({ where: { email } });
    
    if (existingUser) {
      return Response.json({ message: "Email sudah terdaftar" }, { status: 400 });
    }

    // ✅ HASH PASSWORD SEBELUM DISIMPAN
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword, // Simpan password yang sudah di-hash
        username,
      },
    });

    return Response.json({ 
      success: true,
      message: "Registrasi berhasil!",
      user: {
        id: user.id,
        email: user.email,
        username: user.username
      }
    }, { status: 201 });

  } catch (error) {
    console.error(error);
    return Response.json({ message: "Terjadi kesalahan di server" }, { status: 500 });
  }
}