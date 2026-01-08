import Link from "next/link";
import { HiDocumentText } from "react-icons/hi";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-slate-800/40 backdrop-blur-md px-8 py-4 rounded-xl border border-white/10 shadow-lg sticky top-4 z-50">
      
      <Link href={"/"} className="flex items-center gap-2 text-white font-bold text-xl tracking-wider hover:text-cyan-400 transition-colors">
        <HiDocumentText size={28} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        NoteX.
      </Link>
      
      <Link 
        className="bg-white text-slate-900 px-6 py-2 rounded-lg font-bold text-sm hover:bg-cyan-50 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:-translate-y-1" 
        href={"/addNote"}
      >
        + Add Note
      </Link>
    </nav>
  );
}