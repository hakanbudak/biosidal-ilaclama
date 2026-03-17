export interface Bug {
    slug: string;
    name: string;
    scientificName: string;
    danger: "low" | "medium" | "high";
    description: string;
    symptoms: string[];
    risks: string[];
    prevention: string[];
    treatment: {
        method: string;
        chemicals: string[];
        frequency: string;
        notes: string;
    };
    seoKeywords: string[];
}

export const bugsData: Bug[] = [
    {
        slug: "hamambocegi",
        name: "Hamamböceği",
        scientificName: "Blattodea",
        danger: "high",
        description: "Hamamböcekleri, çok hızlı üreyen ve hastalık taşıma potansiyeli yüksek olan haşerelerdir. Özellikle sıcak ve nemli karanlık ortamları (mutfak, banyo) tercih ederler. Gündüzleri saklanıp geceleri aktif hale geçerler.",
        symptoms: ["Yuvalarda siyah dışkı lekeleri", "Geceleri ani ışıkta kaçışan böcekler", "Küf benzeri ağır koku", "Döküntü veya yumurta paketleri (ootheca)"],
        risks: ["Salmonella, E. coli gibi bakterileri taşıma", "Astım ve alerjik reaksiyonları tetikleme", "Yiyecek ve içecek kontaminasyonu"],
        prevention: ["Yiyecekleri hava almaz kaplarda saklamak", "Çöp kutularının ağzını kapalı tutmak", "Su sızıntılarını ve rutubeti gidermek", "Çatlak ve yarıkları silikon ile kapatmak"],
        treatment: {
            method: "Jel bait uygulaması ve rezidüel sıvı ilaçlama",
            chemicals: ["Fipronil", "İmidakloprid"],
            frequency: "Yoğunluğa bağlı olarak 3-6 ayda bir",
            notes: "Jel ilaçlar böceklerin yuvalarında birbirlerini zehirlemelerini sağlayarak kesin çözüm sunar."
        },
        seoKeywords: ["hamamböceği ilaçlama izmir", "kalorifer böceği ilaçlama", "izmir hamamböceği çözümü"]
    },
    {
        slug: "karinca",
        name: "Karınca",
        scientificName: "Formicidae",
        danger: "low",
        description: "Karıncalar genellikle yiyecek arayışı için evleri ve iş yerlerini istila ederler. Koloniler halinde yaşarlar ve bir kez yiyecek kaynağı bulduklarında binlerce karınca o noktaya yönelebilir.",
        symptoms: ["Belirli bir güzergahta ilerleyen karınca sürüleri", "Süpürgeliklerde veya dolap içlerinde kum birikintileri", "Yiyecek paketlerinde delikler"],
        risks: ["Yiyeceklerin kontamine olması", "Bazı türlerin ahşap eşyalara zarar vermesi (Marangoz karınca)", "Isırma ve hafif alerjik reaksiyonlar"],
        prevention: ["Mutfak tezgahını ve zeminleri temiz tutmak", "Şekerli ve yağlı kalıntıları hemen temizlemek", "Pencere ve kapı kenarlarındaki boşlukları kapatmak"],
        treatment: {
            method: "Bait istasyonu ve toz ilaç uygulaması",
            chemicals: ["Boraks bazlı formülasyonlar", "Bifentrin"],
            frequency: "Sorun oldukça veya yılda 1 kez",
            notes: "İlaçlanan karıncalar zehri yuvaya taşıyarak kraliçenin yok edilmesini sağlar."
        },
        seoKeywords: ["karınca ilaçlama izmir", "evde karınca çözümü", "izmir karınca ilaçlama firması"]
    },
    {
        slug: "fare-sican",
        name: "Fare ve Sıçan",
        scientificName: "Rodentia",
        danger: "high",
        description: "Fareler ve sıçanlar, kabloları kemirerek yangın riski oluşturan ve çevreye zararlı hastalıkları yayan tehlikeli kemirgenlerdir. Çok dar alanlardan bile geçebilme esnekliğine sahiptirler.",
        symptoms: ["Kemirilmiş gıda ambalajları, kablolar ve eşyalar", "Tavan arasında veya duvar içlerinde tıkırtı sesleri", "Siyah renkli, pirinç tanesi büyüklüğünde dışkılar", "Evcil hayvanların huzursuz davranışları"],
        risks: ["Hantavirüs, Leptospiroz, Veba gibi ölümcül hastalıklar", "Elektrik tesisatını kemirerek kısa devre/yangın çıkarma", "Eşyalara ve yapısal alanlara ciddi maddi hasar"],
        prevention: ["Bina dışındaki tüm delik ve çatlakları metal ağ ile kapatmak", "Bahçede ve dış alanlarda çöp, hurda veya erzak biriktirmemek", "Evcil hayvan mamalarını açıkta bırakmamak"],
        treatment: {
            method: "Rodentisit (fare zehiri) istasyonları ve mekanik kapanlar",
            chemicals: ["Bromadiolon", "Brodifakum"],
            frequency: "İstasyonların aylık kontrolü ve yenilenmesi",
            notes: "Çocukların ve evcil hayvanların ulaşamayacağı kilitli istasyonlar kullanılır."
        },
        seoKeywords: ["fare ilaçlama izmir", "sıçan ilaçlama", "izmir kemirgen kontrol", "çatı faresi ilaçlama"]
    },
    {
        slug: "sivrisinek",
        name: "Sivrisinek",
        scientificName: "Culicidae",
        danger: "medium",
        description: "Özellikle yaz aylarında hem ısırıklarıyla rahatsızlık veren hem de durgun sularda hızla üreyen uçucu haşerelerdir.",
        symptoms: ["Akşam ve gece saatlerinde vızıltı", "Vücutta kaşıntılı, kızarık ısırıklar", "Durgun su birikintilerinde yüzen larvalar"],
        risks: ["Sıtma, Batı Nil Virüsü, Zika gibi hastalıkları bulaştırma", "Aşırı kaşıntı ve sekonder cilt enfeksiyonları", "Uyku kalitesinin düşmesi"],
        prevention: ["Etraftaki durgun suları (saksı altı, kova) boşaltmak", "Pencerelere ve kapılara sineklik taktırmak", "Fesleğen, lavanta gibi koku yayan bitkiler kullanmak"],
        treatment: {
            method: "ULV sis makinesi (soğuk sisleme) ve larva mücadelesi",
            chemicals: ["Deltametrin", "Permetrin"],
            frequency: "Yaz dönemi boyunca her 15-20 günde bir",
            notes: "Açık alanlarda gün doğumu veya gün batımı saatlerinde ilaçlama en etkili sonucu verir."
        },
        seoKeywords: ["sivrisinek ilaçlama izmir", "bahçe sivrisinek ilaçlama", "izmir sinek ilaçlama"]
    },
    {
        slug: "karasinek",
        name: "Karasinek",
        scientificName: "Musca domestica",
        danger: "medium",
        description: "Karasinekler, çöp ve atık alanlarından beslenip insan yaşam alanlarına göç ettikleri için ciddi hijyen sorunu yaratırlar.",
        symptoms: ["Özellikle gündüzleri odada uçuşan sinekler", "Cam, duvar veya gıdalar üzerinde siyah sinek dışkısı lekeleri"],
        risks: ["Kolera, tifo, dizanteri gibi bağırsak enfeksiyonları", "Açıkta kalan gıdaların üzerine yumurta bırakmaları"],
        prevention: ["Çöpleri sık sık atmak ve kapaklı çöp kovası kullanmak", "Evcil hayvan dışkılarını bahçede bekletmemek"],
        treatment: {
            method: "Işık tuzakları, feromon tuzakları ve yüzey ilaçlaması",
            chemicals: ["Sipermetrin", "Özel karasinek yemleri (Granül)"],
            frequency: "Mevsimsel olarak yoğunluğa göre",
            notes: "Restoran ve kafeler için EFK (Elektrikli Sinek Öldürücü) cihazları ile desteklenir."
        },
        seoKeywords: ["karasinek ilaçlama izmir", "restoran sinek ilaçlama", "izmir uçan haşere"]
    },
    {
        slug: "pire",
        name: "Pire",
        scientificName: "Siphonaptera",
        danger: "high",
        description: "Pireler, evcil ve sokak hayvanlarından insanlara geçebilen, kan emerek beslenen ve inanılmaz zıplama yeteneğine sahip asalak böceklerdir. Üremeleri çok hızlıdır.",
        symptoms: ["Bileklerde ve ayaklarda arka arkaya dizilmiş kırmızı, kaşıntılı ısırıklar", "Evcil hayvanların sürekli kaşınması", "Halı veya yataklarda siyah, kum tanesi gibi pire dışkıları", "Evde zıplayan minik siyah noktalar görülmesi"],
        risks: ["Aşırı alerjik reaksiyonlar ve dermatit", "Tenya (bağırsak kurdu) bulaştırma riski", "Geçmişte veba gibi hastalıkların ana taşıyıcısı olmaları"],
        prevention: ["Evcil hayvanlara düzenli pire damlası/tasması uygulamak", "Sokak hayvanları ile temastan sonra kıyafetleri yüksek ısıda yıkamak", "Evdeki halı ve koltukları sık sık, yüksek çekiş gücüyle süpürmek", "Kuş ve kemirgen yuvalarını evden uzak tutmak"],
        treatment: {
            method: "Detaylı yüzey, halı ve çatlak sprey ilaçlaması (Rezüdiyel + IGR)",
            chemicals: ["İmidakloprid", "S-metoprene (Büyüme Düzenleyici)"],
            frequency: "Genellikle tek uygulama yeterlidir, yoğun istilada 14 gün sonra tekrar",
            notes: "İlaçlama öncesinde evcil hayvanların ortamdan mutlaka uzaklaştırılması ve detaylı süpürme yapılması gerekir."
        },
        seoKeywords: ["pire ilaçlama izmir", "evde pire nasıl yok edilir", "izmir kedi köpek piresi ilaçlama"]
    },
    {
        slug: "kene",
        name: "Kene",
        scientificName: "Ixodida",
        danger: "high",
        description: "Keneler ormanlık, çalılık ve yüksek otlaklı alanlarda yaşayan tehlikeli parazitlerdir. İnsan ve hayvan kanı emerek beslenirler ve çok uzun süre yapışık kalabilirler.",
        symptoms: ["Evcil hayvanların derisine yapışmış, fasulye büyüklüğüne gelmiş keneler", "Bahçede yüksek otların üzerinde bekleyen keneler", "Vücutta (özellikle kıvrım yerlerinde) siyahımsı bir böceğin yapışmış olması"],
        risks: ["Kırım Kongo Kanamalı Ateşi (KKKA)", "Lyme Hastalığı", "Anemi (hayvanlarda yoğun vakalarda)"],
        prevention: ["Piknik dönemi sonrası vücut kontrolü yapmak", "Bahçedeki otları kısa kesmek ve düzenli bakım yapmak", "Doğaya çıkarken paçaları çorap içine sokmak ve açık renk kıyafet giymek"],
        treatment: {
            method: "Bahçe, yeşil alan ve çevresel dış mekan ilaçlaması",
            chemicals: ["Akarisit bazlı ürünler", "Geniş spektrumlu piretroidler"],
            frequency: "İlkbahar başlangıcından sonbahara kadar aylık",
            notes: "Kene ilaçlaması kesinlikle profesyoneller tarafından yapılmalıdır. İlaç sadece dış mekana uygulanır."
        },
        seoKeywords: ["kene ilaçlama izmir", "bahçe kene ilaçlama", "izmir akar ilaçlama"]
    },
    {
        slug: "tahtakurusu",
        name: "Tahtakurusu",
        scientificName: "Cimex lectularius",
        danger: "high",
        description: "Tahtakuruları; yatak, koltuk ve ahşap eşyaların dikiş, kıvrım ve çatlaklarında gizlenen, yalnızca kan emerek beslenen ve tespiti zor haşerelerdir.",
        symptoms: ["Sabahları vücutta kanlı, kaşıntılı, dizili ısırık izleri", "Yatak çarşaflarında minik pas rengi kan lekeleri", "Yatak dikişlerinde gözle görünen böcekler veya beyazımsı dışkı noktaları", "Yoğun istilada odaya sinen tatlı, kişniş benzeri bir koku"],
        risks: ["Aşırı alerjik deri döküntüleri", "Psikolojik stres, anksiyete ve uyku bozukluğu", "Hastalık bulaştırmasa da yaraların iltihaplanma riski"],
        prevention: ["Seyahat dönemi sonrası bavulları kontrol edip dışarıda yıkamak", "İkinci el mobilya ve eşya alırken detaylı şekilde incelemek", "Yatak ve koltuk kılıflarını düzenli yıkamak"],
        treatment: {
            method: "Detaylı kimyasal sprey uygulaması ve bazı durumlarda ısıl işlem",
            chemicals: ["Piretrin", "Neonikotinoid"],
            frequency: "10-14 gün aralıklarla en az 2 seans",
            notes: "Tahtakuruları yumurtaları ilaçlara karşı oldukça dirençlidir. Bu yüzden 2. ve 3. ilaçlama yumurtadan çıkan yavrular için şarttır."
        },
        seoKeywords: ["tahtakurusu ilaçlama izmir", "yatak böceği ilaçlama", "izmir tahtakurusu kesin çözüm"]
    },
    {
        slug: "ari-esekarisi",
        name: "Arı ve Eşekarısı",
        scientificName: "Vespidae / Anthophila",
        danger: "medium",
        description: "Çatı altları, balkon kenarları ve ağaç dallarında kovan yapan bu canlılar, yuvalarına yaklaşıldığında saldırganlaşabilirler.",
        symptoms: ["Evin etrafında sürekli uçan arı ve eşekarıları", "Çatı veya panjur kutularından gelen uğultu / kovan sesi", "Gözle görülür petek veya kağıdımsı yuvalar"],
        risks: ["Arı sokması alerjisi olanlarda Anaflaktik şok riski", "Çocuk ve evcil hayvanlar için bölgesel tehlike"],
        prevention: ["Binadaki çatlakları ve oyukları kapatmak", "Dış alandaki çöplerin üzerini kapatmak", "Bahçede tatlı meyve ve yiyecek atığı bırakmamak"],
        treatment: {
            method: "Yuva imhası ve kovanın güvenli şekilde uzağa taşınması/ilaçlanması",
            chemicals: ["Piretroid bazlı ürünler"],
            frequency: "Yuva tespit edildikçe, lokal müdahale",
            notes: "Arı/eşekarısı ilaçlaması ve yuva imhası işlemi koruyucu kıyafet olmadan asla yapılmamalıdır."
        },
        seoKeywords: ["eşekarısı yuvası temizleme izmir", "arı ilaçlama firması izmir", "izmir arı kontrol"]
    },
    {
        slug: "guve",
        name: "Güve",
        scientificName: "Tineola bisselliella",
        danger: "low",
        description: "Elbise güveleri tekstil ürünlerini, gıda güveleri ise mutfaktaki bakliyatları hedef alan zararlılardır.",
        symptoms: ["Kıyafetlerde, özellikle yünlü veya ipeklilerde delikler", "Dolap içlerinde uçuşan küçük, grimsi-sarı böcekler", "Bakliyat paketleri içinde ipeksi ağ yapıları (Gıda güvesi için)"],
        risks: ["Kıyafetlerin ve tekstil ürünlerinin kullanılmaz hale gelmesi", "Bakliyatların, un ve kuruyemişlerin bozulup atılması"],
        prevention: ["Kıyafetleri dolaba kaldırmadan önce yıkamak ve naftalin/lavanta kullanmak", "Bakliyatları hava alabilen pamuklu poşetler veya cam kavanozlarda saklamak", "Dolapları düzenli havalandırmak"],
        treatment: {
            method: "Fimigasyon (dumanlama), feromon tuzakları ve yüzey ilaçlaması",
            chemicals: ["Transflutrin"],
            frequency: "İstila tespit edildiğinde, yılda bir kez önlem",
            notes: "İlaçlama sonrası detaylı temizlik ve etkilenmiş gıdaların atılması şarttır."
        },
        seoKeywords: ["güve ilaçlama izmir", "elbise güvesi çözümü", "izmir mutfak güvesi ilaçlama"]
    }
];
