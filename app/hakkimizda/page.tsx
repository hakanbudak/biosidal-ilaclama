import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, MapPin } from "lucide-react";

export const metadata: Metadata = {
    title: "Hakkımızda | Biosidal İlaçlama İzmir",
    description: "İzmir ve çevre illerde profesyonel haşere ilaçlama hizmeti sunan Biosidal İlaçlama ekibi hakkında bilgi alın.",
};

export default function AboutPage() {
    const regions = [
        "İzmir Merkez (Konak, Alsancak)",
        "Bornova, Bayraklı",
        "Karşıyaka, Çiğli",
        "Buca, Gaziemir",
        "Torbalı, Menderes",
        "Selçuk, Kuşadası",
        "Manisa Merkez",
        "Aydın Merkez",
        "Muğla Merkez"
    ];

    return (
        <div className="bg-white">
            {/* Page Header */}
            <section className="bg-slate-900 py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply border-b-4 border-accent"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Hakkımızda</h1>
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                        Halk sağlığını korumayı ilke edinmiş sağduyulu ve sertifikalı ekibimizle tanışın.
                    </p>
                </div>
            </section>

            {/* Story & Certifications */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Şirket Hikayemiz</h2>
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 space-y-4">
                                <p>
                                    <strong>Biosidal İlaçlama</strong> olarak uzun yıllardır İzmir ve çevre illerinde (Manisa, Aydın, Muğla) ev, iş yeri, fabrika ve restoranlara profesyonel haşere kontrol çözümleri sunuyoruz. Amacımız sadece böcekleri öldürmek değil, kalıcı ve sağlıklı bir yaşam alanı yaratmaktır.
                                </p>
                                <p>
                                    Sürekli gelişen ilaçlama teknolojilerini takip ediyor, Dünya Sağlık Örgütü (WHO) ve T.C. Sağlık Bakanlığı normlarına uygun formülasyonlar (Jel, rezidüel, ULV) kullanıyoruz. Evcil hayvanlarınız ve çocuklarınızın yaşayacağı alanları onlar için toksik olmayan profesyonel ürünlerle koruma altına alıyoruz.
                                </p>
                                <p>
                                    Sorunlara geçici lokal müdahaleler yerine; vektörlerin üreme kaynaklarını tespit eden "Entegre Zararlı Yönetimi (IPM)" prensiplerini benimsiyoruz.
                                </p>
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <span className="font-semibold text-slate-800">T.C. Sağlık Bakanlığı Ruhsatlı İlaçlar</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <span className="font-semibold text-slate-800">ÜTS (Ürün Takip Sistemi) Kayıtlı Ürünler</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <span className="font-semibold text-slate-800">Mesleki Yeterlilik (MYK) Sertifikalı Operatörler</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.pexels.com/photos/4098778/pexels-photo-4098778.jpeg?auto=compress&cs=tinysrgb&w=1200"
                                alt="İlaçlama ekibimiz"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                                <div className="text-white">
                                    <h3 className="text-2xl font-bold mb-2">Modern Ekipmanlar</h3>
                                    <p className="text-slate-300">ULV soğuk sisleme makineleri ve profesyonel ekipmanlarla hizmet veriyoruz.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Areas */}
            <section className="py-20 bg-primary text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Hizmet Verdiğimiz Bölgeler</h2>
                            <p className="mb-8 text-primary-100 text-lg leading-relaxed">
                                İzmir merkezli ekibimiz, mobil araç ağı sayesinde Ege Bölgesi'ndeki 4 ana ile aynı gün içerisinde veya planlı periyodik servislerle ulaşabilmektedir.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {regions.map((region, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <MapPin className="w-5 h-5 text-accent" />
                                        <span className="font-medium">{region}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-md">
                            <h3 className="text-2xl font-bold mb-4 text-accent">Kurumsal ve Bireysel Çözümler</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                                    <span><strong>Ev & Apartman:</strong> Ortak alan ve daire içi garantili ilaçlama.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                                    <span><strong>Gıda İşletmeleri (Restoran & Kafe):</strong> Düzenli kontrol ve raporlama, EFK sistemleri.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                                    <span><strong>Fabrika & Depo:</strong> Açık ve kapalı alan kemirgen/yürüyen haşere istasyon kurulumu.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
