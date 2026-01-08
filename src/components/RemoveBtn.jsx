"use client";

import { HiOutlineTrash } from "react-icons/hi";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RemoveBtn({ id }) {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false); // Modal dikhana h ya nahi
  const [deleting, setDeleting] = useState(false); // Delete process ka loader

  const removeNote = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`http://localhost:3000/api/notes?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        if (window.location.pathname.includes("/viewNote")) {
            router.push("/");
            router.refresh(); 
         } else {
            router.refresh();
         }
      }
    } catch (error) {
        console.log(error);
        setDeleting(false);
    }
  };

  return (
    <>
      {/* Delete Icon Button */}
      <button 
        onClick={() => setShowModal(true)} 
        className="p-2 text-red-400 hover:text-red-600 hover:bg-slate-800 rounded-lg transition-colors"
        title="Delete Note"
      >
        <HiOutlineTrash size={20} />
      </button>

      {/* CUSTOM POPUP MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-2xl max-w-sm w-full transform transition-all scale-100">
            
            <h3 className="text-xl font-bold text-white mb-2">Delete Note?</h3>
            <p className="text-slate-400 mb-6">
              Are you sure you want to delete this? This action cannot be undone.
            </p>

            <div className="flex gap-3 justify-end">
              {/* Cancel Button */}
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors font-medium"
              >
                Cancel
              </button>
              
              {/* Delete Confirm Button */}
              <button 
                onClick={removeNote}
                disabled={deleting}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-lg transition-colors font-medium flex items-center gap-2"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}