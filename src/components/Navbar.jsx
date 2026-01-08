import Link from "next/link";
import { HiPlus } from "react-icons/hi";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-slate-900/50 backdrop-blur-md border border-white/5 shadow-2xl px-8 py-4 rounded-2xl sticky top-4 z-50">
      
      {/* Logo: Orange to Purple Gradient (Warmth) */}
      <Link href={"/"} className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-rose-500 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform tracking-wide">
        NoteX.
      </Link>
      
      <Link 
        className="flex items-center gap-2 bg-slate-800 text-white border border-slate-700 px-6 py-2.5 rounded-full font-medium shadow-lg hover:bg-slate-700 hover:border-orange-500/50 hover:shadow-orange-500/20 hover:-translate-y-1 transition-all duration-300" 
        href={"/addNote"}
      >
        <HiPlus size={20} className="text-orange-400"/>
        <span>Add Note</span>
      </Link>
    </nav>
  );
}