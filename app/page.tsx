import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold mb-4">
          Selamat Datang!
        </h1>
        <p className="text-gray-300 mb-8 max-w-md mx-auto" >
          Dont have an account? <Link href="/register" className="text-blue-500 hover:underline">Create a new account now.</Link>
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}
