"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const resUsers = await fetch("/api/admin/users");
    const resPosts = await fetch("/api/admin/posts");
    const usersData = await resUsers.json();
    const postsData = await resPosts.json();
    setUsers(usersData);
    setPosts(postsData);
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Dashboard Admin</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Daftar User</h2>
          <div className="bg-gray-800 p-6 rounded-lg shadow-md overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2">ID</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Tanggal Daftar</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user: any) => (
                  <tr key={user.id} className="border-b border-gray-700">
                    <td className="py-2">{user.id}</td>
                    <td className="py-2">{user.username}</td>
                    <td className="py-2">{user.email}</td>
                    <td className="py-2">
                      {new Date(user.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Daftar Postingan</h2>
          <div className="bg-gray-800 p-6 rounded-lg shadow-md">
            {posts.map((post: any) => (
              <div key={post.id} className="mb-4 border-b border-gray-700 pb-2">
                <h3 className="text-xl font-bold">{post.title}</h3>
                <p className="text-gray-300">{post.content}</p>
                <p className="text-sm text-gray-500">
                  oleh {post.author?.username ?? "Anonim"} •{" "}
                  {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
