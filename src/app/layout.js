import Navbar from "../components/Navbar";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata = {
  title: "NoteX | Your Creative Space",
  description: "Capture your ideas instantly.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Background: Base Dark Slate (Blue-ish Black) */}
      <body className={`${poppins.className} bg-slate-950 text-white min-h-screen relative overflow-x-hidden`}>
        
        {/* === UPDATED BLOBS: WARM COLORS ADDED === */}
        <div className="fixed inset-0 -z-10 w-full h-full">
           
           {/* Left Blob: Deep Purple/Blue (Base) */}
           <div className="absolute top-10 -left-10 w-80 h-80 bg-indigo-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
           
           {/* Right Blob: FIERY ORANGE/RED (Warmth) */}
           <div className="absolute top-0 -right-4 w-80 h-80 bg-orange-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-2000"></div>
           
           {/* Bottom Blob: YELLOW/ROSE (Highlight) */}
           <div className="absolute -bottom-8 left-20 w-80 h-80 bg-rose-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-4000"></div>
        
        </div>

        <div className="max-w-4xl mx-auto p-4 relative z-10">
          <Navbar />
          <div className="mt-8">{children}</div>
        </div>
      </body>
    </html>
  );
}