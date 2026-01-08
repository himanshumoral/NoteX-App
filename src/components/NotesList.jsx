import Link from "next/link";
import RemoveBtn from "./RemoveBtn";
import { HiPencilAlt, HiExternalLink, HiOutlineDocumentAdd } from "react-icons/hi";

// DATA FETCHING FUNCTION
const getNotes = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/notes", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch notes");
    }

    return res.json();
  } catch (error) {
    console.log("Error loading notes: ", error);
    return { notes: [] };
  }
};

export default async function NotesList() {
  const { notes } = await getNotes();

  // === EMPTY STATE (Jab koi note na ho) ===
  if (!notes || notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-20 text-center opacity-0 animate-slide-up" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
        
        {/* Glowing Circle Background */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative p-8 bg-slate-900 ring-1 ring-white/10 rounded-full">
            <HiOutlineDocumentAdd size={60} className="text-slate-500 group-hover:text-orange-400 transition-colors duration-300"/>
          </div>
        </div>

        <h2 className="mt-8 text-2xl font-bold text-white tracking-wide">
          No Notes Found
        </h2>
        
        <p className="mt-2 text-slate-400 max-w-sm">
          It feels a bit empty here. Why not create your first masterpiece?
        </p>

        {/* Create Button in Empty State */}
        <Link 
          href="/addNote" 
          className="mt-8 px-8 py-3 bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-semibold rounded-full shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-1"
        >
          Create First Note
        </Link>
      </div>
    );
  }

  // === LIST STATE (Jab notes hon) ===
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {notes.map((t) => (
        <div
          key={t._id}
          className="group relative bg-slate-900/80 backdrop-blur-sm border border-white/5 rounded-2xl shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
        >
          {/* Top Gradient Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-t-2xl opacity-80 group-hover:opacity-100 transition-opacity"></div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              
              {/* Clickable Title */}
              <Link href={`/viewNote/${t._id}`} className="block w-full">
                <h2 className="font-bold text-xl text-slate-100 mb-1 group-hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-2">
                  {t.title}
                  <HiExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity text-xs" size={16}/>
                </h2>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  {new Date(t.createdAt).toLocaleDateString()}
                </p>
              </Link>

              {/* === Actions (Edit & Delete - Perfect Alignment) === */}
              <div className="flex items-center gap-2 pl-2">
                <Link href={`/editNote/${t._id}`} className="p-2 text-slate-400 hover:text-yellow-400 hover:bg-slate-800 rounded-lg transition-colors">
                  <HiPencilAlt size={20} />
                </Link>
                <RemoveBtn id={t._id} />
              </div>
            </div>

            {}
            <Link href={`/viewNote/${t._id}`}>
                <p className="text-slate-300 leading-relaxed text-sm line-clamp-3 cursor-pointer hover:text-slate-100 transition-colors">
                {t.description}
                </p>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}