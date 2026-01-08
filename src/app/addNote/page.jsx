"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddNote() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false); // Loader state
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Title and description are required.");
      return;
    }

    setLoading(true); // Loader start

    try {
      const res = await fetch("http://localhost:3000/api/notes", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        throw new Error("Failed to create a note");
      }
    } catch (error) {
      console.log(error);
      setLoading(false); // Error aaye to loader rok do
    }
  };

  return (
    <div className="flex justify-center items-center pt-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 w-full max-w-lg shadow-2xl backdrop-blur-sm">
        <h1 className="text-2xl font-bold text-white mb-4">Create New Note</h1>
        
        <input
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          className="bg-slate-900 border border-slate-700 text-white p-4 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder-slate-500"
          type="text"
          placeholder="Note Title"
        />

        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="bg-slate-900 border border-slate-700 text-white p-4 rounded-lg h-40 resize-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder-slate-500"
          placeholder="Write your note description here..."
        />

        <button
          type="submit"
          disabled={loading} // Loading ke time click band
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transform transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? (
            <>
              {/* Spinning Loader Icon */}
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </>
          ) : (
            "Add Note"
          )}
        </button>
      </form>
    </div>
  );
}