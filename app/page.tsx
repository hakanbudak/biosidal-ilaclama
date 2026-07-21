import Link from "next/link";
import { Phone, Users, Calendar, MapPin, Award } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ServiceCards from "@/components/ServiceCards";
import BugCard from "@/components/BugCard";
import { bugsData } from "@/lib/bugs-data";
import { siteConfig } from "@/lib/config";

export default function Home() {
  // Get 3 specific bugs for the preview
  const previewBugs = bugsData.filter((b) =>
    ["hamambocegi", "fare-sican", "tahtakurusu"].includes(b.slug)
  );

  return (
    <>
      <HeroSection />

      {/* Features Banner */}
      <section className="bg-slate-900 border-t border-slate-800 relative z-20 mt-12 sm:mt-0">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="flex items-center gap-4 px-4 py-2">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="text-white font-bold">Lisanslı & Sertifikalı</h4>
                <p className="text-slate-400 justify-self-start text-sm mt-1">Bakanlık onaylı profesyonel ekip</p>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 pt-6 md:pt-2">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="text-white font-bold">Aynı Gün Hizmet</h4>
                <p className="text-slate-400 text-sm mt-1">Acil durumlara hızlı müdahale</p>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 pt-6 md:pt-2">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <div className="relative">
                  <span className="text-xl">🌿</span>
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold">Çevre Dostu İlaçlar</h4>
                <p className="text-slate-400 text-sm mt-1">Evcil hayvan ve bebek dostu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bug Guide Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Yaygın Haşere Problemleri
              </h2>
              <p className="text-lg text-slate-600">
                İzmir ve çevresinde en sık karşılaştığımız, size ve sevdiklerinize zarar verebilecek haşere türlerini tanıyın.
              </p>
            </div>
            <Link
              href="/bocekler"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark shrink-0 pb-1 border-b-2 border-primary transition-colors"
            >
              Tüm Rehberi Gör &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewBugs.map((bug, idx) => (
              <div key={bug.slug}>
                <BugCard bug={bug} delay={idx * 0.1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-accent">500+</div>
              <p className="text-primary-100 font-medium tracking-wide">Mutlu Müşteri</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-accent">8+</div>
              <p className="text-primary-100 font-medium tracking-wide">Yıllık Deneyim</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-accent">15+</div>
              <p className="text-primary-100 font-medium tracking-wide">Hizmet Bölgesi</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-accent">%100</div>
              <p className="text-primary-100 font-medium tracking-wide">Güvenli İlaçlar</p>
            </div>
          </div>
        </div>
      </section>

      <ServiceCards />

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Müşterilerimiz Neler Söylüyor?
            </h2>
            <p className="text-slate-600 text-lg">
              Yüzlerce referansımız ile ev ve iş yerlerinizdeki haşere sorunlarına kesin ve kalıcı çözümler üretiyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative hover:shadow-md transition-shadow">
              <div className="text-4xl text-accent/20 absolute top-4 right-6 font-serif">"</div>
              <div className="flex gap-1 mb-4 text-accent">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-slate-700 mb-6 italic leading-relaxed">
                "Restoranımızın mutfağındaki kalorifer böceği problemi için aradık. Aynı gün gelip jel uygulama yaptılar. 3 aydır tek bir böcek bile görmedik. Çok profesyoneller."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">AY</div>
                <div>
                  <h5 className="font-bold text-slate-900">Ahmet Y.</h5>
                  <p className="text-sm text-slate-500">İşletme Sahibi, Alsancak</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative hover:shadow-md transition-shadow">
              <div className="text-4xl text-accent/20 absolute top-4 right-6 font-serif">"</div>
              <div className="flex gap-1 mb-4 text-accent">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-slate-700 mb-6 italic leading-relaxed">
                "Evde kedimiz olduğu için ilaçlama yaptırmaktan çok korkuyorduk. Kullanılan ilaçların pet-friendly olduğunu detaylıca anlattılar. Pire sorunumuz 2 saat içinde çözüldü."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">EK</div>
                <div>
                  <h5 className="font-bold text-slate-900">Elif K.</h5>
                  <p className="text-sm text-slate-500">Ev Hanımı, Karşıyaka</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative hover:shadow-md transition-shadow">
              <div className="text-4xl text-accent/20 absolute top-4 right-6 font-serif">"</div>
              <div className="flex gap-1 mb-4 text-accent">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-slate-700 mb-6 italic leading-relaxed">
                "Çatıda fare sesleri duyuyorduk. Ekipler dışarıdan ve içeriden istasyon kurulumu yaptılar. Çok kibar ve işini iyi yapan bir ekip. Kesinlikle tavsiye ederim."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">MS</div>
                <div>
                  <h5 className="font-bold text-slate-900">Mehmet S.</h5>
                  <p className="text-sm text-slate-500">Emekli, Bornova</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-20 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1630132170363-23df4f97184a?auto=format&fit=crop&w=2000&q=80')" }}>
        <div className="absolute inset-0 bg-slate-900/90 mix-blend-multiply"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              İzmir'de Haşere Sorununuz mu var?
            </h2>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              Vakit kaybetmeden profesyonel destek alın. Aynı gün, garantili ve güvenli ilaçlama ile sağlıklı yaşam alanlarına kavuşun.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-bold text-xl transition-all shadow-lg hover:shadow-accent/30 hover:-translate-y-1"
              >
                <Phone className="w-6 h-6" />
                Hemen İletişime Geçin
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
