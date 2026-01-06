import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold mb-4">
          Selamat Datang!
        </h1>

        <div className="text-gray-300 mb-6 max-w-md mx-auto">
          <ul className="space-y-1">
            <li>Muhammad Farhan</li>
            <li>Akhmad Jazuli Al Faris</li>
            <li>Annasdyto Virlib Aprillio</li>
            <li>Bintang Harum Rahmatulloh</li>
          </ul>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
