import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface CompanionPageProps {
  params: {
    id: string;
  };
}

export default async function CompanionPage({ params }: CompanionPageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <main className="h-full p-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Companion Session</h1>
        <p className="text-muted-foreground mb-8">
          Start your voice-powered learning session with your AI companion.
        </p>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
            <div className="companion-avatar bg-primary/10">
              <div className="text-6xl">🤖</div>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Ready to Learn?</h2>
              <p className="text-muted-foreground">
                Click the button below to start your voice conversation
              </p>
            </div>

            <button className="btn-mic px-8 py-4 text-lg">
              Start Voice Session
            </button>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">Session Transcript</h3>
          <div className="transcript-message">
            <p className="text-muted-foreground text-center py-8">
              Transcript will appear here once the session starts...
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
