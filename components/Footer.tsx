import Link from "next/link";
import { Phone, MapPin, Mail, Instagram, Facebook } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
                    {/* Col 1: Brand & Info */}
                    <div>
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-2xl font-bold text-white">
                                Biosidal <span className="text-accent">İlaçlama</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            İzmir, Manisa, Aydın ve Muğla bölgelerinde, Sağlık Bakanlığı onaylı ve sertifikalı profesyonel ilaçlama hizmetleri. Ev ve iş yerleriniz için 7/24 kesintisiz, güvenilir çözümler üretiyoruz.
                        </p>
                        <div className="flex items-center gap-4">
                            <a
                                href={siteConfig.socialLinks.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href={siteConfig.socialLinks.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Col 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Hızlı Bağlantılar</h3>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <Link href="/" className="hover:text-accent transition-colors">Ana Sayfa</Link>
                            </li>
                            <li>
                                <Link href="/hakkimizda" className="hover:text-accent transition-colors">Hakkımızda</Link>
                            </li>
                            <li>
                                <Link href="/bocekler" className="hover:text-accent transition-colors">Böcek Rehberi</Link>
                            </li>
                            <li>
                                <Link href="/iletisim" className="hover:text-accent transition-colors">İletişim</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 3: Contact */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Önemli Bilgiler</h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                                <span>{siteConfig.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-accent shrink-0" />
                                <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-accent transition-colors">
                                    {siteConfig.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent shrink-0" />
                                <a href={`mailto:${siteConfig.email}`} className="hover:text-accent transition-colors">
                                    {siteConfig.email}
                                </a>
                            </li>
                            <li className="mt-2 text-sm text-slate-400 bg-slate-800/50 p-4 rounded-lg">
                                <p><strong>Hafta İçi:</strong> {siteConfig.workingHours.weekdays}</p>
                                <p><strong>Cumartesi:</strong> {siteConfig.workingHours.saturday}</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} Biosidal İlaçlama. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
}
