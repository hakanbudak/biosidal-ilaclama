import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
    title: "İletişim | Biosidal İlaçlama İzmir — Hemen Ara veya Yaz",
    description: "İzmir, Manisa, Aydın, Muğla bölgelerinde haşere ilaçlama hizmeti için bizimle hemen iletişime geçin. Ücretsiz fiyat teklifi alın.",
};

export default function ContactPage() {
    const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
        siteConfig.whatsappText
    )}`;

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header */}
            <section className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply border-b-4 border-accent"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">İletişime Geçin</h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                        Hızlı, garantili ve güvenilir böcek ilaçlama teklifi almak için bize ulaşın. Müşteri temsilcilerimiz en kısa sürede size geri dönüş yapacaktır.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-7xl mx-auto">

                        {/* Left Column: Contact Info */}
                        <div className="lg:w-1/2 flex flex-col justify-between">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900 mb-8">Sabit İletişim Kanallarımız</h2>

                                <div className="space-y-8">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                            <Phone className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Müşteri Hizmetleri</h3>
                                            <p className="text-slate-500 mb-3">7/24 çağrı merkezimize ulaşabilirsiniz.</p>
                                            <div className="flex flex-col gap-2">
                                                <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex font-bold text-xl hover:text-primary transition-colors">
                                                    {siteConfig.phone}
                                                </a>
                                                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex text-[#25D366] font-semibold hover:underline">
                                                    WhatsApp Destek Hattı
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">E-posta Adresimiz</h3>
                                            <p className="text-slate-500 mb-2">Kurumsal teklifler için mail gönderebilirsiniz.</p>
                                            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-lg hover:text-primary transition-colors">
                                                {siteConfig.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                            <Clock className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Çalışma Saatleri</h3>
                                            <p className="text-slate-500 mb-1">Hafta İçi: <span className="font-semibold text-slate-800">{siteConfig.workingHours.weekdays}</span></p>
                                            <p className="text-slate-500 mb-1">Cumartesi: <span className="font-semibold text-slate-800">{siteConfig.workingHours.saturday}</span></p>
                                            <p className="text-slate-500">Pazar: <span className="text-slate-400 italic">Operasyon Devam Eder, Merkez Kapalı</span></p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                            <MapPin className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Merkez Ofis Adresi</h3>
                                            <p className="text-slate-600 font-medium max-w-xs leading-relaxed">
                                                {siteConfig.address}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Insert */}
                            <div className="mt-12 w-full h-64 rounded-2xl overflow-hidden shadow-sm border border-slate-200">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100000.100000!2d27.1287!3d38.4192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bbd862a762cacd%3A0x628cbba1a59ce8fe!2zS09OQUsgL8OFWk3EsFI!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Ofis Konumu"
                                ></iframe>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="lg:w-1/2">
                            <ContactForm />
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
