"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddUserPage() {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        bio,
        profileImageUrl: image,
      }),
    });

    if (res.ok) {
      router.push(`/${username}`);
    } else {
      alert("User already exists or error occurred");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur p-6 rounded-xl w-80 space-y-4"
      >
        <h1 className="text-xl font-semibold text-white">Add User</h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 rounded"
        />

        <input
          placeholder="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full p-2 rounded"
        />

        <input
          placeholder="Profile image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full p-2 rounded"
        />

        <button className="w-full bg-black text-white p-2 rounded">
          Create Profile
        </button>
      </form>
    </main>
  );
}
