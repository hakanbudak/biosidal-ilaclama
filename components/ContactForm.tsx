"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

type FormData = {
    fullName: string;
    phone: string;
    email: string;
    location: string;
    bugType: string;
    message: string;
};

const locations = [
    "İzmir - Merkez (Konak, Alsancak)",
    "İzmir - Karşıyaka / Çiğli",
    "İzmir - Bornova / Bayraklı",
    "İzmir - Buca / Gaziemir",
    "İzmir - Torbalı / Menderes",
    "İzmir - Urla / Çeşme / Seferihisar",
    "Manisa Merkez ve İlçeleri",
    "Aydın Merkez ve İlçeleri",
    "Muğla Merkez ve İlçeleri",
];

const bugTypes = [
    "Hamamböceği",
    "Karınca",
    "Fare / Sıçan",
    "Sivrisinek / Karasinek",
    "Pire / Kene",
    "Tahtakurusu",
    "Arı / Eşekarısı",
    "Güve / Diğer",
    "Genel İlaçlama (Önlem Amaçlı)"
];

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        // Simulate API call
        console.log("Form verileri:", data);

        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            reset();

            // Reset success message after 5 seconds
            setTimeout(() => setIsSuccess(false), 5000);
        }, 1500);
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Hemen Fiyat Alın</h3>

            {isSuccess ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center space-y-3">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-green-800">Talebiniz Alındı!</h4>
                    <p className="text-green-700 text-sm">
                        Mesajınız bize ulaştı. Müşteri temsilcimiz en kısa sürede sizi arayarak detaylı bilgi ve fiyat iletecektir.
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">
                            Ad Soyad <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="fullName"
                            type="text"
                            className={`w-full rounded-lg border ${errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-primary'} px-4 py-2.5 outline-none focus:ring-2 transition-shadow`}
                            placeholder="Örn: Ahmet Yılmaz"
                            {...register("fullName", { required: "Ad soyad zorunludur" })}
                            aria-invalid={errors.fullName ? "true" : "false"}
                        />
                        {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                            Telefon Numarası <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="phone"
                            type="tel"
                            className={`w-full rounded-lg border ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-primary'} px-4 py-2.5 outline-none focus:ring-2 transition-shadow`}
                            placeholder="05XX XXX XX XX"
                            {...register("phone", {
                                required: "Telefon numarası zorunludur",
                                pattern: {
                                    value: /^[0-9\s\-\+\(\)]+$/,
                                    message: "Geçerli bir telefon numarası giriniz"
                                }
                            })}
                        />
                        {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                            E-posta Adresi (İsteğe Bağlı)
                        </label>
                        <input
                            id="email"
                            type="email"
                            className="w-full rounded-lg border border-slate-300 focus:ring-primary px-4 py-2.5 outline-none focus:ring-2 transition-shadow"
                            placeholder="ornek@email.com"
                            {...register("email", {
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Geçerli bir e-posta adresi giriniz"
                                }
                            })}
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1">
                            Şehir / İlçe <span className="text-red-500">*</span>
                        </label>
                        <select
                            id="location"
                            className={`w-full rounded-lg border ${errors.location ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-primary'} px-4 py-2.5 outline-none focus:ring-2 transition-shadow bg-white`}
                            {...register("location", { required: "Lütfen bir bölge seçin" })}
                        >
                            <option value="">Seçiniz...</option>
                            {locations.map((loc) => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                        {errors.location && <p className="mt-1 text-sm text-red-500">{errors.location.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="bugType" className="block text-sm font-medium text-slate-700 mb-1">
                            Sorun Türü <span className="text-red-500">*</span>
                        </label>
                        <select
                            id="bugType"
                            className={`w-full rounded-lg border ${errors.bugType ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-primary'} px-4 py-2.5 outline-none focus:ring-2 transition-shadow bg-white`}
                            {...register("bugType", { required: "Lütfen haşere türünü seçin" })}
                        >
                            <option value="">Seçiniz...</option>
                            {bugTypes.map((bug) => (
                                <option key={bug} value={bug}>{bug}</option>
                            ))}
                        </select>
                        {errors.bugType && <p className="mt-1 text-sm text-red-500">{errors.bugType.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                            Mesajınız (Varsa)
                        </label>
                        <textarea
                            id="message"
                            rows={4}
                            className="w-full rounded-lg border border-slate-300 focus:ring-primary px-4 py-2.5 outline-none focus:ring-2 transition-shadow resize-none"
                            placeholder="Detaylı bilgi veya ekstra notlarınızı buraya yazabilirsiniz..."
                            {...register("message")}
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3.5 px-4 rounded-lg font-bold text-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Gönderiliyor...
                            </>
                        ) : (
                            <>
                                <Send className="w-5 h-5" />
                                Talebi Gönder
                            </>
                        )}
                    </button>

                    <p className="text-xs text-center text-slate-500 mt-4">
                        Gönder butonuna tıklayarak verilerinizin gizlilik politikamız kapsamında işlenmesini kabul etmiş olursunuz.
                    </p>
                </form>
            )}
        </div>
    );
}
