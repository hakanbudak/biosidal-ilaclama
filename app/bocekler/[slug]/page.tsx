import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { bugsData } from "@/lib/bugs-data";
import { siteConfig } from "@/lib/config";
import {
    ShieldAlert,
    Activity,
    AlertTriangle,
    Syringe,
    ShieldCheck,
    ArrowLeft,
    Phone
} from "lucide-react";

export async function generateStaticParams() {
    return bugsData.map((bug) => ({
        slug: bug.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const bug = bugsData.find((b) => b.slug === resolvedParams.slug);

    if (!bug) {
        return { title: "Bulunamadı" };
    }

    return {
        title: `${bug.name} İlaçlama ve Çözüm Yöntemleri | Biosidal İzmir`,
        description: bug.description.substring(0, 150) + "...",
        keywords: bug.seoKeywords.join(", "),
    };
}

export default async function BugDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const bug = bugsData.find((b) => b.slug === resolvedParams.slug);

    if (!bug) {
        notFound();
    }

    const getDangerColor = (level: "low" | "medium" | "high") => {
        switch (level) {
            case "high": return "bg-red-500 text-white";
            case "medium": return "bg-orange-500 text-white";
            case "low": return "bg-yellow-500 text-white";
            default: return "bg-slate-500 text-white";
        }
    };

    const getDangerLabel = (level: "low" | "medium" | "high") => {
        switch (level) {
            case "high": return "Yüksek Tehlike";
            case "medium": return "Orta Tehlike";
            case "low": return "Düşük Tehlike";
            default: return "Bilinmiyor";
        }
    };

    const getBugImage = (slug: string) => {
        const images: Record<string, string> = {
            "hamambocegi": "https://images.pexels.com/photos/11032990/pexels-photo-11032990.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "karinca": "https://images.pexels.com/photos/1104974/pexels-photo-1104974.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "fare-sican": "https://images.pexels.com/photos/14399486/pexels-photo-14399486.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "sivrisinek": "https://images.pexels.com/photos/12972048/pexels-photo-12972048.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "karasinek": "https://images.pexels.com/photos/6171297/pexels-photo-6171297.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "pire": "https://images.pexels.com/photos/12953356/pexels-photo-12953356.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "kene": "https://images.pexels.com/photos/35062495/pexels-photo-35062495.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "tahtakurusu": "https://images.pexels.com/photos/8293670/pexels-photo-8293670.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "ari-esekarisi": "https://images.pexels.com/photos/1685636/pexels-photo-1685636.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "guve": "https://images.pexels.com/photos/1502481/pexels-photo-1502481.jpeg?auto=compress&cs=tinysrgb&w=1600",
        };
        return images[slug] || "https://images.pexels.com/photos/19789837/pexels-photo-19789837.jpeg?auto=compress&cs=tinysrgb&w=1600";
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative h-[40vh] min-h-[400px] flex items-end pb-12">
                <Image
                    src={getBugImage(bug.slug)}
                    alt={bug.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <Link href="/bocekler" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        Rehbere Dön
                    </Link>
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                            {bug.name}
                        </h1>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-lg ${getDangerColor(bug.danger)}`}>
                            {bug.danger === "high" && <ShieldAlert className="w-4 h-4" />}
                            {getDangerLabel(bug.danger)}
                        </span>
                    </div>
                    <p className="text-xl text-slate-300 italic font-medium">
                        {bug.scientificName}
                    </p>
                </div>
            </section>

            {/* Content */}
            <div className="container mx-auto px-4 mt-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Content */}
                    <div className="lg:w-2/3 space-y-12">

                        {/* Description */}
                        <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                <Activity className="w-6 h-6 text-primary" />
                                Bu Böceği Tanıyın
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                {bug.description}
                            </p>
                        </section>

                        {/* Symptoms & Risks Grid */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                    <span className="text-2xl">🔍</span>
                                    Belirtiler
                                </h2>
                                <ul className="space-y-4">
                                    {bug.symptoms.map((symptom, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-700">
                                            <div className="w-2 h-2 rounded-full bg-slate-300 mt-2 shrink-0"></div>
                                            <span className="leading-relaxed">{symptom}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section className="bg-red-50/50 rounded-2xl p-8 shadow-sm border border-red-100">
                                <h2 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-3">
                                    <AlertTriangle className="w-6 h-6 text-red-600" />
                                    Sağlık Riskleri
                                </h2>
                                <ul className="space-y-4">
                                    {bug.risks.map((risk, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-red-800">
                                            <div className="w-2 h-2 rounded-full bg-red-400 mt-2 shrink-0"></div>
                                            <span className="leading-relaxed font-medium">{risk}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        {/* Treatment */}
                        <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-0"></div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 relative z-10">
                                <Syringe className="w-6 h-6 text-primary" />
                                Nasıl İlaçlanır?
                            </h2>
                            <div className="space-y-6 relative z-10">
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <h3 className="font-semibold text-slate-900 mb-1 text-sm uppercase tracking-wider">Yöntem</h3>
                                    <p className="text-lg text-primary-dark font-medium">{bug.treatment.method}</p>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="font-semibold text-slate-900 mb-2 text-sm uppercase tracking-wider">Kullanılan Etken Maddeler</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {bug.treatment.chemicals.map((chem, idx) => (
                                                <span key={idx} className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-sm text-slate-700 font-medium">
                                                    {chem}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 mb-2 text-sm uppercase tracking-wider">Uygulama Sıklığı</h3>
                                        <p className="text-slate-700 font-medium">{bug.treatment.frequency}</p>
                                    </div>
                                </div>

                                <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 mt-6">
                                    <h3 className="font-semibold text-blue-900 mb-2 text-sm uppercase tracking-wider">Uzman Notu</h3>
                                    <p className="text-blue-800 leading-relaxed italic">{bug.treatment.notes}</p>
                                </div>
                            </div>
                        </section>

                        {/* Prevention */}
                        <section className="bg-green-50 rounded-2xl p-8 shadow-sm border border-green-100">
                            <h2 className="text-2xl font-bold text-green-900 mb-6 flex items-center gap-3">
                                <ShieldCheck className="w-6 h-6 text-green-600" />
                                Önleme İpuçları
                            </h2>
                            <ul className="grid sm:grid-cols-2 gap-4">
                                {bug.prevention.map((prev, idx) => (
                                    <li key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-green-50/50">
                                        <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-green-800 font-medium text-sm md:text-base leading-relaxed">{prev}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                    </div>

                    {/* Sidebar CTA */}
                    <div className="lg:w-1/3">
                        <div className="sticky top-28 bg-slate-900 rounded-2xl p-8 shadow-xl text-white">
                            <h3 className="text-2xl font-bold mb-4">Profesyonel Destek Alın</h3>
                            <p className="text-slate-300 mb-8 leading-relaxed">
                                {bug.name} sorununuz kendi başınıza çözülemez. Bakanlık onaylı ekibimizle profesyonel ilaçlama hizmeti için hemen bize ulaşın.
                            </p>
                            <div className="space-y-4">
                                <a
                                    href={`tel:${siteConfig.phoneRaw}`}
                                    className="flex items-center justify-center gap-3 w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-xl font-bold transition-all"
                                >
                                    <Phone className="w-5 h-5" />
                                    Hemen Ara: {siteConfig.phone}
                                </a>
                                <Link
                                    href="/iletisim"
                                    className="flex items-center justify-center gap-3 w-full bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl font-bold transition-all border border-white/10"
                                >
                                    Online Teklif Formu
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

// Temporary internal CheckCircle since we removed direct lucide-react import for it by accident
function CheckCircle(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    );
}
