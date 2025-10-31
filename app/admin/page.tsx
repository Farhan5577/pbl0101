"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user") || "null");
    if (!stored || stored.role !== "admin") {
      window.location.href = "/";
    } else {
      setUser(stored);
      fetchUsers();
      fetchPosts();
    }
  }, []);

  const fetchUsers = async () => {
    const res = await fetch("/api/admin/users");
    const data = await res.json();
    setUsers(data);
  };

  const fetchPosts = async () => {
    const res = await fetch("/api/admin/posts");
    const data = await res.json();
    setPosts(data);
  };

  const handleDeleteUser = async (id: number) => {
    if (!confirm("Yakin ingin menghapus user ini?")) return;
    await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchUsers();
  };

  const deletePost = async (id: number) => {
    if (!confirm("Yakin ingin menghapus postingan ini?")) return;

    const res = await fetch("/api/admin/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      alert("Postingan berhasil dihapus!");
      fetchPosts();
    } else {
      alert("Gagal menghapus postingan!");
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-green-400">Dashboard Admin</h1>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        {user && (
          <p className="text-center text-gray-400 mb-6">
            Selamat datang, {user.username} ({user.role})
          </p>
        )}

        {/* Daftar User */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-10">
          <h2 className="text-xl font-semibold mb-4">Daftar Pengguna</h2>
          <table className="w-full border border-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-700 text-left">
                <th className="p-2">Username</th>
                <th className="p-2">Email</th>
                <th className="p-2">Role</th>
                <th className="p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-gray-700">
                  <td className="p-2">{u.username}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">{u.role}</td>
                  <td className="p-2">
                    <button
                      onClick={() => handleDeleteUser(u.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Daftar Postingan */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Semua Postingan</h2>
          {posts.length > 0 ? (
            posts.map((post) => (
              <div
                key={post.id}
                className="border border-gray-700 rounded-lg p-4 mb-3 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">{post.title}</h3>
                  <p className="text-gray-400">{post.content}</p>
                  <p className="text-sm text-gray-500">
                    oleh{" "}
                    <span className="text-green-400">
                      {post.author?.username ?? "Anonim"}
                    </span>{" "}
                    • {new Date(post.createdAt).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => deletePost(post.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                >
                  Hapus
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-400">Belum ada postingan</p>
          )}
        </div>
      </div>
    </main>
  );
}
