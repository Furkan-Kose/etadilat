import { Bath, ChefHat, Droplets, Flame, Home, Zap } from "lucide-react"

export const services = [
    {
        id: 'su-tesisati',
        title: 'Su Tesisatı',
        description: 'Profesyonel su tesisatı kurulumu, bakım ve onarım hizmetleri. Sızıntı tespiti ve acil müdahale.',
        icon: Droplets,
        image: '/images/su-tesisat.webp',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        features: ['Sızıntı tespiti', 'Boru değişimi', 'Musluk montajı', 'Acil müdahale'],
        scope: [
            'Sıhhi tesisat kurulumu',
            'Sızıntı tespiti ve onarımı',
            'Musluk ve armatür montajı',
            'Boru değişimi ve yenileme',
            'Su sayacı montajı',
            'Acil su tesisatı müdahalesi'
        ],
        process: [
            'Keşif ve durum tespiti',
            'Proje planlaması',
            'Malzeme temini',
            'Montaj ve kurulum',
            'Test ve kontrol',
            'Teslim ve garanti'
        ],
        benefits: [
            'Uzman ekip ile güvenli montaj',
            'Kaliteli malzeme kullanımı',
            'Hızlı ve temiz çalışma',
            '2 yıl işçilik garantisi',
            '7/24 acil müdahale',
            'Uygun fiyat garantisi'
        ]
    },
    {
        id: "elektrik-tesisati",
        title: 'Elektrik Tesisatı',
        description: 'Güvenli elektrik tesisatı kurulumu, pano montajı ve elektriksel bakım hizmetleri. Tüm elektrik işlerinizi güvenle bize bırakabilirsiniz.',
        icon: Zap,
        image: '/images/elektrik-tesisat.webp',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        features: ['Pano montajı', 'Kablo çekimi', 'Aydınlatma', 'Güvenlik sistemleri'],
        scope: [
            'Elektrik panosu montajı',
            'Kablo çekimi ve bağlantıları',
            'Aydınlatma sistemleri',
            'Priz ve anahtar montajı',
            'Güvenlik sistemleri',
            'Elektrik bakım ve onarım'
        ],
        process: [
            'Elektrik projesinin hazırlanması',
            'Malzeme listesi ve temin',
            'Kablo çekimi',
            'Pano montajı',
            'Test ve ölçüm',
            'Elektrik raporu teslimi'
        ],
        benefits: [
            'Lisanslı elektrikçi kadrosu',
            'Güvenlik standartlarına uygunluk',
            'Kaliteli elektrik malzemeleri',
            'Elektrik raporu ile teslim',
            'Uzun vadeli garanti',
            'Hızlı ve güvenli montaj'
        ]
    },
    {
        id: 'dogalgaz-tesisati',
        title: 'Doğalgaz Tesisatı',
        description: 'Lisanslı doğalgaz tesisatı kurulumu, bakım ve güvenlik kontrolleri.',
        icon: Flame,
        image: '/images/dogalgaz-tesisat.webp',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        features: ['Lisanslı montaj', 'Güvenlik kontrolü', 'Bakım hizmetleri', 'Sertifikalı işçilik'],
        scope: [
            'Doğalgaz tesisatı kurulumu',
            'Kombi bağlantısı',
            'Güvenlik vanası montajı',
            'Gaz kaçağı kontrolü',
            'Bakım ve onarım',
            'Güvenlik sertifikası'
        ],
        process: [
            'Proje onayı ve izin işlemleri',
            'Malzeme temini',
            'Tesisat montajı',
            'Basınç testi',
            'Güvenlik kontrolü',
            'Sertifika teslimi'
        ],
        benefits: [
            'Lisanslı doğalgaz teknisyenleri',
            'Güvenlik standartlarına tam uyum',
            'Kaliteli doğalgaz malzemeleri',
            'Resmi sertifika ile teslim',
            'Düzenli bakım hizmeti',
            'Güvenli kullanım eğitimi'
        ]
    },
    {
        id: 'banyo-tadilati',
        title: 'Banyo Tadilatı',
        description: 'Modern banyo tasarımı ve uygulaması. Seramik, saniter ware ve aksesuar montajı.',
        icon: Bath,
        image: '/images/banyo-tadilat.webp',
        color: 'text-cyan-600',
        bgColor: 'bg-cyan-50',
        features: ['Tasarım danışmanlığı', 'Seramik döşeme', 'Saniter montajı', 'Su yalıtımı'],
        scope: [
            'Banyo tasarım danışmanlığı',
            'Seramik ve fayans döşeme',
            'Saniter ware montajı',
            'Su yalıtımı',
            'Aydınlatma ve elektrik',
            'Aksesuar montajı'
        ],
        process: [
            'Tasarım ve planlama',
            'Eski banyo sökümü',
            'Su yalıtımı uygulaması',
            'Seramik döşeme',
            'Saniter montajı',
            'Son kontroller ve teslim'
        ],
        benefits: [
            'Profesyonel tasarım desteği',
            'Su yalıtımı garantisi',
            'Kaliteli seramik ve saniter',
            'Hızlı ve temiz çalışma',
            'Uzun vadeli garanti',
            'Uygun fiyat seçenekleri'
        ]
    },
    {
        id: 'mutfak-tadilati',
        title: 'Mutfak Tadilatı',
        description: 'Fonksiyonel mutfak tasarımı, dolap montajı ve beyaz eşya yerleştirme hizmetleri.',
        icon: ChefHat,
        image: '/images/mutfak-tadilat.webp',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        features: ['Mutfak tasarımı', 'Dolap montajı', 'Tezgah yapımı', 'Beyaz eşya montajı'],
        scope: [
            'Mutfak tasarım danışmanlığı',
            'Mutfak dolabı montajı',
            'Tezgah yapımı ve montajı',
            'Beyaz eşya yerleştirme',
            'Aydınlatma sistemleri',
            'Seramik ve fayans işleri'
        ],
        process: [
            'Ölçü alma ve tasarım',
            'Dolap üretimi',
            'Eski mutfak sökümü',
            'Dolap montajı',
            'Tezgah ve beyaz eşya montajı',
            'Son rötuşlar ve teslim'
        ],
        benefits: [
            'Özel tasarım mutfak dolabı',
            'Kaliteli tezgah malzemeleri',
            'Profesyonel montaj ekibi',
            'Beyaz eşya montaj hizmeti',
            'Fonksiyonel çözümler',
            'Uzun vadeli garanti'
        ]
    },
    {
        id: 'cati-izolasyon',
        title: 'Çatı ve İzolasyon',
        description: 'Su yalıtımı, ısı yalıtımı ve çatı onarım hizmetleri. Uzun vadeli garanti.',
        icon: Home,
        image: '/images/cati-izolasyon.webp',
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        features: ['Su yalıtımı', 'Isı yalıtımı', 'Çatı onarımı', 'Garanti belgeli'],
        scope: [
            'Su yalıtımı uygulaması',
            'Isı yalıtımı sistemleri',
            'Çatı onarım ve bakımı',
            'Çatı kaplama yenileme',
            'Oluk ve iniş boruları',
            'Çatı güvenlik sistemleri'
        ],
        process: [
            'Çatı durumu tespiti',
            'İzolasyon planlaması',
            'Malzeme hazırlığı',
            'İzolasyon uygulaması',
            'Su geçirmezlik testi',
            'Garanti belgesi teslimi'
        ],
        benefits: [
            'Uzun ömürlü izolasyon malzemeleri',
            '10 yıl su yalıtımı garantisi',
            'Enerji tasarrufu sağlar',
            'Profesyonel uygulama',
            'Hava koşullarına dayanıklı',
            'Düzenli kontrol hizmeti'
        ]
    }
]

export const features = [
    {
        title: 'Uzman Ekip',
        description: 'Her alanda deneyimli profesyonel ekibimiz',
        number: '19+'
    },
    {
        title: 'Kalite Garantisi',
        description: 'İşçilik ve malzeme kalitesi garantisi',
        number: '100%'
    },
    {
        title: 'Hızlı Hizmet',
        description: 'Zamanında teslim garantisi',
        number: '24/7'
    },
    {
        title: 'Müşteri Memnuniyeti',
        description: 'Memnun müşteri oranımız',
        number: '98%'
    }
]