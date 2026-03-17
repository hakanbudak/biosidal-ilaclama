import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { Phone, MessageCircle } from "lucide-react";

export default function HeroSection() {
    const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
        siteConfig.whatsappText
    )}`;

    return (
        <section className="relative min-h-[85vh] flex items-center bg-slate-900 overflow-hidden">
            {/* Background with overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://images.pexels.com/photos/4176415/pexels-photo-4176415.jpeg?auto=compress&cs=tinysrgb&w=1600')",
                    backgroundPosition: "center 20%"
                }}
            >
                {/* Lighter, more premium gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent"></div>
                {/* Subtle branding tint */}
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-0">
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent font-medium text-sm mb-6 border border-accent/20 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        7/24 Kesintisiz Hizmet
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                        İzmir'de Profesyonel<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-primary">Böcek ve Haşere</span><br />
                        İlaçlama
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
                        İzmir, Manisa, Aydın ve Muğla'da 7/24 sertifikalı ilaçlama hizmeti. Evler, iş yerleri ve restoranlar için Sağlık Bakanlığı onaylı, %100 güvenli çözümler.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href={`tel:${siteConfig.phoneRaw}`}
                            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-primary/30"
                        >
                            <Phone className="w-5 h-5" />
                            Hemen Ara
                        </a>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition-all"
                        >
                            <MessageCircle className="w-5 h-5 text-[#25D366]" />
                            WhatsApp'tan Yaz
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-8 text-sm font-medium text-slate-400">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            </div>
                            %100 Garantili
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            </div>
                            Bakanlık Onaylı
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
