import ActionButtonlist from "@/components/ActionButtonList";
import InfoList from "@/components/InfoList";
import { TransakWidget } from "@/components/TransakWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-10 min-h-svh">
        <header className="text-center space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">
            Flash Page Crypto
          </h1>
          <p className="text-slate-400">
            Proyecto en desarrollo - Operaciones de crypto
          </p>
        </header>

        <section className="flex flex-col md:flex-row gap-6 justify-center">
          <div>
            <appkit-button />
          </div>
          <div>
            <ActionButtonlist />
          </div>
          <div>
            <TransakWidget />
          </div>
        </section>

        <InfoList />
      </div>
    </main>
  );
}
