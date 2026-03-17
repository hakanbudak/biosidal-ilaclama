import type { Metadata } from "next";
import BugCard from "@/components/BugCard";
import { bugsData } from "@/lib/bugs-data";

export const metadata: Metadata = {
    title: "Böcek Türleri ve İlaçlama Yöntemleri | Biosidal İzmir",
    description: "Hamamböceği, karınca, fare, sivrisinek ve daha fazlası için doğru ilaçlama yöntemlerini öğrenin. İzmir'in haşere rehberi.",
};

export default function BugsGuidePage() {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header */}
            <section className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1594916895315-bb84000ee028?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-slate-900/50"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Zararlılar ve <span className="text-accent">Mücadele Yöntemleri</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                        Ev veya iş yerinizde karşılaştığınız haşere türünü tespit edin ve profesyonel ilaçlama çözümlerimizi keşfedin.
                    </p>
                </div>
            </section>

            {/* Grid List */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {bugsData.map((bug, idx) => (
                            <div key={bug.slug}>
                                <BugCard bug={bug} delay={idx * 0.05} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
