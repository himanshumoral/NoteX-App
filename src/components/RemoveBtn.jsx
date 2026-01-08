"use client";

import { HiOutlineTrash } from "react-icons/hi";
import { useRouter } from "next/navigation";

export default function RemoveBtn({ id }) {
  const router = useRouter();

  const removeNote = async () => {
 
    const confirmed = confirm("Are you sure you want to delete this note? \nThis action cannot be undone.");

    if (confirmed) {
      try {
       
        const res = await fetch(`http://localhost:3000/api/notes?id=${id}`, {
          method: "DELETE",
        });

        if (res.ok) {
          if (window.location.pathname.includes("/viewNote")) {
             router.push("/");
             router.refresh(); 
          } 

          else {
             router.refresh();
          }
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <button 
      onClick={removeNote} 
      className="p-2 text-red-400 hover:text-red-600 hover:bg-slate-800 rounded-lg transition-colors"
      title="Delete Note"
    >
      {/* UPDATE: Icon size 20 kar diya */}
      <HiOutlineTrash size={20} /> 
    </button>
  );
}