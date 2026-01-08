"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi";

export default function EditTopicForm({ id, title, description }) {
  const [newTitle, setNewTitle] = useState(title);
  const [newDescription, setNewDescription] = useState(description);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:3000/api/notes/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ newTitle, newDescription }),
      });

      if (!res.ok) {
        throw new Error("Failed to update topic");
      }

      router.refresh();
      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">
      
      {/* Back Button */}
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors w-fit group">
          <HiArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/>
          <span>Back to Notes</span>
        </Link>
      </div>

      {/* Glassmorphism Form Card - FIRE THEME (Edit Mode) */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-orange-500/20 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl -z-10 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-500/10 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000"></div>

        <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent mb-8">
          Edit Note
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          <div className="flex flex-col gap-2">
            <label className="text-slate-400 text-sm font-semibold uppercase tracking-wider ml-1">Title</label>
            <input
              onChange={(e) => setNewTitle(e.target.value)}
              value={newTitle}
              className="bg-slate-800/80 border border-slate-700 text-white px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-lg placeholder-slate-500"
              type="text"
              placeholder="Topic Title"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-slate-400 text-sm font-semibold uppercase tracking-wider ml-1">Description</label>
            <textarea
              onChange={(e) => setNewDescription(e.target.value)}
              value={newDescription}
              rows={6}
              className="bg-slate-800/80 border border-slate-700 text-white px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-base placeholder-slate-500 resize-none"
              placeholder="Topic Description"
            />
          </div>

          <button className="mt-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-orange-500/25 hover:-translate-y-1 transition-all duration-300 w-full md:w-auto self-end">
            Update Note
          </button>
        </form>
      </div>
    </div>
  );
}