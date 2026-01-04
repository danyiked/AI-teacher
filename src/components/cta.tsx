import Link from "next/link";
import { Plus, GraduationCap, Code, MessageSquare, Volume2, Users, Book } from "lucide-react";

export const CTA = () => {
  return (
    <section className="bg-gray-900 rounded-2xl border-2 border-gray-800 p-8 flex flex-col items-center text-center min-h-[500px]">
      {/* Badge */}
      <div className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-500 font-semibold text-sm mb-6">
        Start learning your way
      </div>

      {/* Heading */}
      <h2 className="text-3xl font-bold text-white mb-4 max-w-sm">
        Build a Personalize Learning Companion
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-8 max-w-md leading-relaxed">
        Pick a name, subject, voice, & personality — and start learning through voice conversations that feel natural and fun.
      </p>

      {/* Icons Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center">
          <GraduationCap className="w-8 h-8 text-purple-400" />
        </div>
        <div className="w-16 h-16 rounded-xl bg-yellow-500/20 flex items-center justify-center">
          <Code className="w-8 h-8 text-yellow-400" />
        </div>
        <div className="w-16 h-16 rounded-xl bg-pink-500/20 flex items-center justify-center">
          <MessageSquare className="w-8 h-8 text-pink-400" />
        </div>
        <div className="w-16 h-16 rounded-xl bg-blue-500/20 flex items-center justify-center">
          <Volume2 className="w-8 h-8 text-blue-400" />
        </div>
        <div className="w-16 h-16 rounded-xl bg-purple-600/30 flex items-center justify-center relative">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 opacity-50"></div>
          <GraduationCap className="w-10 h-10 text-white relative z-10" />
        </div>
        <div className="w-16 h-16 rounded-xl bg-cyan-500/20 flex items-center justify-center">
          <Users className="w-8 h-8 text-cyan-400" />
        </div>
        <div className="col-span-3 flex justify-center gap-6">
          <div className="w-16 h-16 rounded-xl bg-yellow-500/20 flex items-center justify-center">
            <Book className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Button */}
      <Link href="/companions/new" className="w-full max-w-sm">
        <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Build New Companion
        </button>
      </Link>
    </section>
  );
};
