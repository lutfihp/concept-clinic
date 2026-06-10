export interface Article {
  slug: string
  date: string
  readingTime: number
  image: string
  category: { id: string; en: string }
  title: { id: string; en: string }
  excerpt: { id: string; en: string }
  content: { id: string; en: string }
}

export const articles: Article[] = [
  {
    slug: 'kulit-sehat-musim-hujan',
    date: '2025-11-12',
    readingTime: 4,
    image: '/images/article-1.jpg',
    category: { id: 'Perawatan Kulit', en: 'Skin Care' },
    title: {
      id: 'Tips Menjaga Kulit Sehat di Musim Hujan',
      en: 'Tips for Keeping Your Skin Healthy in the Rainy Season',
    },
    excerpt: {
      id: 'Kelembapan tinggi di musim hujan bisa memicu masalah kulit seperti jerawat dan infeksi jamur. Simak panduan dari dokter kami.',
      en: 'High humidity during the rainy season can trigger skin problems like acne and fungal infections. Read our doctors\' guide.',
    },
    content: {
      id: `Musim hujan membawa udara lembap yang berdampak langsung pada kondisi kulit. Kelembapan tinggi menciptakan lingkungan yang ideal bagi bakteri dan jamur untuk berkembang, sehingga risiko jerawat, folikulitis, dan infeksi kulit meningkat secara signifikan.

Langkah pertama yang paling penting adalah menjaga kebersihan kulit secara konsisten. Cuci wajah dua kali sehari menggunakan pembersih berbasis air yang lembut — hindari sabun yang terlalu keras karena dapat menghilangkan pelindung alami kulit. Setelah beraktivitas di luar, segera bersihkan wajah dan area tubuh yang berkeringat. Keringat yang dibiarkan terlalu lama di permukaan kulit dapat menyumbat pori dan memperparah jerawat.

Pemilihan pelembap juga perlu disesuaikan dengan kondisi musim. Di musim hujan, pilih pelembap berbasis gel atau lotion ringan yang non-comedogenic. Produk berbasis minyak berat sebaiknya dihindari karena dapat memperparah penyumbatan pori. Jangan lupa untuk tetap menggunakan tabir surya — sinar UV tetap menembus awan mendung dan dapat menyebabkan kerusakan kulit jangka panjang. Pilih sunscreen dengan formula ringan dan broad-spectrum SPF 30 atau lebih.

Terakhir, perhatikan asupan air putih. Banyak orang mengurangi minum air saat cuaca tidak panas, padahal hidrasi dari dalam sangat penting untuk menjaga elastisitas dan kecerahan kulit. Konsultasikan ke dokter spesialis jika masalah kulit tidak membaik dalam dua minggu, karena beberapa kondisi membutuhkan perawatan medis yang tepat.`,
      en: `The rainy season brings high humidity that directly affects your skin's condition. Elevated moisture creates an ideal environment for bacteria and fungi to thrive, significantly increasing the risk of acne, folliculitis, and skin infections.

The most important first step is maintaining consistent skin hygiene. Wash your face twice daily using a gentle water-based cleanser — avoid overly harsh soaps that strip the skin's natural barrier. After outdoor activities, promptly cleanse your face and any areas prone to sweating. Sweat left on the skin's surface for too long can clog pores and worsen breakouts.

Your moisturiser choice should also be adjusted for the season. During the rainy months, opt for a gel-based or lightweight lotion that is non-comedogenic. Heavy oil-based products should be avoided as they can exacerbate pore blockages. Remember to continue using sunscreen — UV rays still penetrate cloud cover and can cause long-term skin damage. Choose a lightweight, broad-spectrum sunscreen of SPF 30 or higher.

Finally, pay attention to your water intake. Many people drink less when the weather is cool, but hydration from within is essential for maintaining skin elasticity and radiance. Consult a dermatologist if skin issues do not improve within two weeks, as some conditions require targeted medical treatment.`,
    },
  },
  {
    slug: 'spkk-vs-dokter-umum',
    date: '2025-10-28',
    readingTime: 5,
    image: '/images/article-2.jpg',
    category: { id: 'Edukasi Medis', en: 'Medical Education' },
    title: {
      id: 'SpKK vs Dokter Umum: Apa Bedanya untuk Kulit Kamu?',
      en: "Dermatologist vs GP: What's the Difference for Your Skin?",
    },
    excerpt: {
      id: 'Banyak pasien tidak tahu kapan harus ke dokter umum dan kapan harus ke SpKK. Artikel ini membantu kamu memahami perbedaannya.',
      en: 'Many patients don\'t know when to see a GP versus a dermatologist. This article helps you understand the difference.',
    },
    content: {
      id: `Ketika muncul masalah kulit, banyak orang langsung mencari solusi sendiri — mulai dari mencoba produk skincare baru hingga meminta saran dari forum online. Namun tidak semua kondisi kulit bisa diatasi tanpa bantuan medis profesional. Pertanyaannya: haruskah kamu ke dokter umum atau langsung ke dokter spesialis kulit (SpKK)?

Dokter umum memiliki pemahaman dasar tentang penyakit kulit yang umum seperti dermatitis kontak, ruam alergi, dan infeksi ringan. Mereka dapat memberikan resep obat topikal dan oral untuk kondisi yang tidak terlalu kompleks. Biaya konsultasi ke dokter umum juga umumnya lebih terjangkau, dan mereka sering menjadi pintu masuk pertama dalam sistem layanan kesehatan.

SpKK atau Spesialis Kulit dan Kelamin adalah dokter yang telah menyelesaikan pendidikan spesialis selama 3–4 tahun setelah pendidikan dokter umum. Mereka terlatih menangani lebih dari 3.000 jenis kondisi kulit, termasuk kondisi yang kompleks dan langka. Untuk kasus jerawat nodulokistik, psoriasis, eksim berat, melasma refrakter, atau kondisi autoimun yang memengaruhi kulit, SpKK adalah pilihan yang tepat.

Sebagai panduan praktis: konsultasikan ke dokter umum jika masalah kulit ringan, baru terjadi, dan tidak disertai rasa sakit berlebihan. Namun segera ke SpKK jika kondisi tidak membaik setelah 2–4 minggu dengan pengobatan dasar, jika melibatkan area sensitif seperti wajah atau kelamin, atau jika ada tanda-tanda infeksi yang memburuk. Investasi konsultasi yang tepat sejak awal dapat menghindarkan kamu dari komplikasi yang lebih mahal dan menyakitkan di kemudian hari.`,
      en: `When a skin problem appears, many people immediately seek their own solutions — from trying new skincare products to asking for advice on online forums. But not every skin condition can be resolved without professional medical help. The question is: should you see a general practitioner (GP) or go directly to a dermatologist (SpKK)?

A GP has a foundational understanding of common skin conditions such as contact dermatitis, allergic rashes, and minor infections. They can prescribe topical and oral medications for less complex conditions. Consultation fees are generally more affordable, and GPs often serve as the first point of entry into the healthcare system.

A dermatologist (SpKK — Spesialis Kulit dan Kelamin) is a doctor who has completed a 3–4 year specialist residency after medical school. They are trained to manage more than 3,000 types of skin conditions, including complex and rare ones. For nodulocystic acne, psoriasis, severe eczema, refractory melasma, or autoimmune conditions affecting the skin, a dermatologist is the right choice.

As a practical guide: visit your GP for mild skin issues that are new and not accompanied by significant pain. Go directly to a dermatologist if the condition does not improve after 2–4 weeks of basic treatment, if it involves sensitive areas such as the face or genitals, or if there are signs of worsening infection. The right consultation from the start can save you from more expensive and painful complications down the line.`,
    },
  },
  {
    slug: 'mengenal-chemical-peel',
    date: '2025-10-05',
    readingTime: 6,
    image: '/images/article-3.jpg',
    category: { id: 'Prosedur Estetika', en: 'Aesthetic Procedures' },
    title: {
      id: 'Mengenal Chemical Peel: Manfaat, Risiko, dan Siapa yang Cocok',
      en: "Understanding Chemical Peels: Benefits, Risks, and Who It's For",
    },
    excerpt: {
      id: 'Chemical peel adalah prosedur estetika yang semakin populer. Tapi apakah cocok untuk semua jenis kulit? Dokter kami menjelaskan.',
      en: 'Chemical peels are an increasingly popular aesthetic procedure. But are they suitable for all skin types? Our doctors explain.',
    },
    content: {
      id: `Chemical peel adalah prosedur medis di mana larutan kimia dioleskan ke permukaan kulit untuk mengeksfoliasi lapisan terluar. Hasilnya, kulit baru yang lebih halus, cerah, dan merata tumbuh menggantikan lapisan yang diangkat. Prosedur ini efektif untuk mengatasi berbagai masalah kulit termasuk hiperpigmentasi, bekas jerawat dangkal, tekstur kasar, dan tanda-tanda penuaan dini.

Ada tiga tingkatan chemical peel yang umum digunakan. Superficial peel menggunakan asam dengan konsentrasi rendah seperti AHA (glikolat, laktat) atau BHA (salisilat) dan hanya menargetkan lapisan epidermis paling atas. Ini cocok untuk perawatan rutin dan membutuhkan waktu pemulihan yang minimal. Medium peel menggunakan TCA (trichloroacetic acid) dengan konsentrasi 15–35% dan menembus hingga lapisan dermis atas — efektif untuk bekas jerawat sedang dan hiperpigmentasi yang lebih dalam. Deep peel menggunakan fenol dan ditujukan untuk kondisi kulit yang lebih serius; membutuhkan anestesi dan masa pemulihan beberapa minggu.

Siapa yang cocok menjalani chemical peel? Kandidat ideal adalah mereka dengan kulit berminyak atau kombinasi yang mengalami jerawat aktif ringan-sedang, bekas noda hitam pasca-jerawat, atau kulit kusam. Pasien dengan kulit Fitzpatrick tipe IV–VI (kulit lebih gelap) perlu penanganan ekstra hati-hati karena risiko hiperpigmentasi pasca-inflamasi (PIH) lebih tinggi.

Risiko yang perlu dipahami meliputi kemerahan sementara, pengelupasan, dan sensitivitas terhadap sinar matahari. Dalam kasus yang jarang terjadi, bisa muncul perubahan warna kulit permanen atau jaringan parut. Itulah mengapa chemical peel harus dilakukan oleh tenaga medis terlatih, bukan di salon kecantikan. Selalu konsultasikan kondisi kulitmu dengan dokter sebelum memutuskan untuk menjalani prosedur ini.`,
      en: `A chemical peel is a medical procedure in which a chemical solution is applied to the skin's surface to exfoliate the outermost layers. As a result, new skin that is smoother, brighter, and more even-toned grows in place of the removed layer. The procedure is effective for treating a range of skin concerns including hyperpigmentation, superficial acne scars, rough texture, and early signs of ageing.

There are three common levels of chemical peels. A superficial peel uses low-concentration acids such as AHAs (glycolic, lactic) or BHAs (salicylic) and targets only the topmost epidermal layer. It is suitable for routine maintenance and requires minimal downtime. A medium peel uses TCA (trichloroacetic acid) at 15–35% concentration and penetrates to the upper dermis — effective for moderate acne scarring and deeper hyperpigmentation. A deep peel uses phenol and is intended for more serious skin conditions; it requires anaesthesia and a recovery period of several weeks.

Who is a good candidate for a chemical peel? The ideal candidate has oily or combination skin experiencing mild-to-moderate active acne, post-acne dark spots, or a dull complexion. Patients with Fitzpatrick skin types IV–VI (darker skin tones) require extra caution due to a higher risk of post-inflammatory hyperpigmentation (PIH).

Risks to understand include temporary redness, peeling, and sun sensitivity. In rare cases, permanent skin discolouration or scarring can occur. This is why chemical peels must be performed by trained medical professionals, not at beauty salons. Always consult a dermatologist about your skin condition before deciding to undergo this procedure.`,
    },
  },
]
