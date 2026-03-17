"use client";

import { motion } from "framer-motion";
import {
    Bug,
    Skull,
    Wind,
    Home,
    Building2,
    Factory,
    ShieldCheck,
    Zap
} from "lucide-react";

interface ServiceItem {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

const services: ServiceItem[] = [
    {
        id: "hamambocegi",
        title: "Hamamböceği İlaçlama",
        description: "Jel bait ve rezidüel sıvı ilaçlama ile kökten çözüm garantisi.",
        icon: <Bug className="w-8 h-8" />
    },
    {
        id: "karinca",
        title: "Karınca İlaçlama",
        description: "Zehirli yem istasyonları ile koloniyi kraliçe dahil yok ediyoruz.",
        icon: <Bug className="w-8 h-8" /> // Replace with specific bug icon if needed
    },
    {
        id: "fare-kemirgen",
        title: "Fare & Kemirgen İmhası",
        description: "Kilitli özel istasyonlar ve rodentisitler ile güvenli fare mücadelesi.",
        icon: <Skull className="w-8 h-8" />
    },
    {
        id: "sinek",
        title: "Sivrisinek & Karasinek",
        description: "ULV soğuk sisleme makineleriyle anında ve kalıcı sinek kontrolü.",
        icon: <Wind className="w-8 h-8" />
    },
    {
        id: "pire-kene",
        title: "Pire & Kene İlaçlama",
        description: "Detaylı yüzey uygulamaları ile evcil hayvanlarınız ve sizin için güvenli ortam.",
        icon: <ShieldCheck className="w-8 h-8" />
    },
    {
        id: "tahtakurusu",
        title: "Tahtakurusu İlaçlama",
        description: "Kimyasal ve ısıl işlem kombinasyonu ile yatak böceklerine kesin çözüm.",
        icon: <Home className="w-8 h-8" />
    },
    {
        id: "ari",
        title: "Arı & Eşekarısı",
        description: "Tehlikeli kovanların ve arı yuvalarının güvenli şekilde temizlenmesi.",
        icon: <Zap className="w-8 h-8" />
    },
    {
        id: "depo-isyeri",
        title: "Depo & İş Yeri İlaçlama",
        description: "Gıda işletmeleri ve depolar için periyodik, sertifikalı ticari haşere kontrolü.",
        icon: <Factory className="w-8 h-8" />
    }
];

export default function ServiceCards() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Profesyonel İlaçlama Hizmetlerimiz
                    </h2>
                    <p className="text-lg text-slate-600">
                        İhtiyacınıza özel, Sağlık Bakanlığı onaylı ilaçlar ve son teknoloji ekipmanlar ile garantili çözümler üretiyoruz.
                    </p>
                </div>

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {services.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={itemVariants}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-accent/30 transition-all duration-300 group"
                        >
                            <div className="w-16 h-16 rounded-xl bg-slate-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 font-sans">
                                {service.title}
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
