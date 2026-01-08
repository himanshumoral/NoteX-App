import Link from "next/link";
import { HiArrowLeft, HiPencilAlt } from "react-icons/hi";
import RemoveBtn from "../../../components/RemoveBtn";

const getTopicById = async (id) => {
  try {
    const res = await fetch(`http://localhost:3000/api/notes/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch topic");
    }

    return res.json();
  } catch (error) {
    console.log(error);
  }
};

export default async function ViewNote({ params }) {
  const { id } = await params;
  const { note } = await getTopicById(id);
  const { title, description, createdAt } = note;

  return (
    <div className="max-w-4xl mx-auto mt-8">
      {/* Navigation Bar inside View Page */}
      <div className="flex justify-between items-center mb-6">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors group">
          <HiArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/>
          <span>Back</span>
        </Link>

        <div className="flex gap-4">
            <Link href={`/editNote/${id}`} className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-colors">
                <HiPencilAlt size={20}/>
                <span>Edit</span>
            </Link>
            {/* Delete Button */}
            <div className="opacity-70 hover:opacity-100">
               <RemoveBtn id={id} />
            </div>
        </div>
      </div>

      {/* Main Content Card - Glassmorphism */}
      <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl relative overflow-hidden min-h-[60vh]">
        
        {/* Top Gradient Line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"></div>

        {/* Date */}
        <p className="text-slate-500 text-sm font-semibold uppercase tracking-widest mb-4">
            {new Date(createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
          {title}
        </h1>

        {/* Divider */}
        <div className="h-px w-full bg-slate-700/50 mb-8"></div>

        {/* Description */}
        <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-wrap">
                {description}
            </p>
        </div>

      </div>
    </div>
  );
}