import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MyJourneyPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <main className="h-full p-4 space-y-4">
      <h1 className="text-3xl font-bold">My Learning Journey</h1>
      <p className="text-muted-foreground">
        Track your progress, review completed sessions, and continue your learning path.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-8">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Total Sessions</h3>
          <p className="text-4xl font-bold text-primary">0</p>
          <p className="text-sm text-muted-foreground mt-2">
            Learning sessions completed
          </p>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Learning Time</h3>
          <p className="text-4xl font-bold text-primary">0 min</p>
          <p className="text-sm text-muted-foreground mt-2">
            Total time spent learning
          </p>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Favorite Subject</h3>
          <p className="text-4xl font-bold text-primary">-</p>
          <p className="text-sm text-muted-foreground mt-2">
            Most studied topic
          </p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-muted-foreground text-center py-8">
            No sessions yet. Start learning by creating your first AI companion!
          </p>
        </div>
      </div>
    </main>
  );
}
