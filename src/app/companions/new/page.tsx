import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function NewCompanionPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <main className="h-full p-4 space-y-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Create Your AI Companion</h1>
        <p className="text-muted-foreground mb-8">
          Personalize your AI tutor by choosing a name, subject, voice, and personality.
        </p>

        <div className="bg-white rounded-lg shadow-md p-8">
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Companion Name</label>
              <input
                type="text"
                placeholder="e.g., Neura the Brainy Explorer"
                className="input"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Subject</label>
              <select className="input">
                <option value="">Select a subject</option>
                <option value="Science">Science</option>
                <option value="Math">Math</option>
                <option value="English Literature">English Literature</option>
                <option value="Coding">Coding</option>
                <option value="Philosophy">Philosophy</option>
                <option value="History">History</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Topic</label>
              <input
                type="text"
                placeholder="e.g., Neural Networks of the Brain"
                className="input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Voice Type</label>
                <select className="input">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Voice Style</label>
                <select className="input">
                  <option value="casual">Casual</option>
                  <option value="formal">Formal</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Duration (minutes)</label>
              <input
                type="number"
                placeholder="30"
                min="10"
                max="120"
                className="input"
              />
            </div>

            <button type="submit" className="btn-primary w-full justify-center">
              Create Companion
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
