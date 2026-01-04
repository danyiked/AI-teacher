import { CompanionCard } from "@/components/companion-card";
import { CompanionsList } from "@/components/companions-list";
import { CTA } from "@/components/cta";
import { RECENT_SESSIONS } from "@/constants";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background pt-20 px-4 md:px-8 lg:px-12 pb-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Dashboard Header */}
        <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>

        {/* Popular Companions Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CompanionCard
            id="1"
            name="Neura the Brainy Explorer"
            topic="Neural Network of the Brain"
            subject="Science"
            duration={45}
            color="#E5D4FF"
          />
          <CompanionCard
            id="2"
            name="Countsy the Number Wizard"
            topic="Derivatives & Integrals"
            subject="Maths"
            duration={30}
            color="#FFE5B4"
          />
          <CompanionCard
            id="3"
            name="Verba the Vocabulary Builder"
            topic="English Literature"
            subject="Language"
            duration={30}
            color="#D4E5FF"
          />
        </section>

        {/* Recently Completed & CTA Section */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
          <CompanionsList
            title="Recently completed lessons"
            companions={RECENT_SESSIONS}
          />
          <CTA />
        </section>
      </div>
    </main>
  );
}
