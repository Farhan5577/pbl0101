"use client";

import { useState, useEffect } from "react";

export default function ProfilePage() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState<any>(null);
  const [form, setForm] = useState({ title: "", content: "", userId: null });
  const [message, setMessage] = useState<string | null>(null);

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
    if (storedUser) {
      setForm((f) => ({ ...f, userId: storedUser.id }));
    }
    fetchPosts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setForm({ title: "", content: "", userId: user?.id || null });
      setMessage("✅ Postingan berhasil dibuat!");
      fetchPosts();

      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">
            Halo, {user ? user.username : "Tamu"}
          </h1>
          {user && (
            <button
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/";
              }}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
            >
              Logout
            </button>
          )}
        </div>

        {message && (
          <div className="mb-4 p-3 rounded bg-green-700 text-center text-white animate-fade">
            {message}
          </div>
        )}

        {user ? (
          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-6 rounded-lg mb-6 flex flex-col gap-3"
          >
            <input
              type="text"
              placeholder="Judul postingan"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="p-3 rounded bg-gray-700 text-white focus:outline-none"
              required
            />
            <textarea
              placeholder="Isi postingan"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="p-3 rounded bg-gray-700 text-white focus:outline-none h-32"
              required
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 py-3 rounded font-semibold"
            >
              Tambah Postingan
            </button>
          </form>
        ) : (
          <p className="text-center text-gray-400">
            Silakan login terlebih dahulu untuk membuat postingan.
          </p>
        )}

        <div className="space-y-4">
          {Array.isArray(posts) && posts.length > 0 ? (
            posts.map((post: any) => (
              <div
                key={post.id}
                className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700"
              >
                <h2 className="text-xl font-semibold">{post.title}</h2>
                <p className="text-gray-300">{post.content}</p>
                <p className="text-sm text-gray-500 mt-2">
                  oleh{" "}
                  <span className="text-green-400">
                    {post.author?.username ?? "Anonim"}
                  </span>{" "}
                  • {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center">Belum ada postingan</p>
          )}
        </div>
      </div>
    </main>
  );
}
