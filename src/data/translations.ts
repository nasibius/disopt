export type Language = 'tr' | 'en';

export const translations = {
  tr: {
    nav: {
      about: 'Proje Özeti',
      problem: 'Problem & Çözüm',
      features: 'Özellikler',
      tech: 'Mimari',
      contact: 'İletişim'
    },
    hero: {
      badge: 'B2B Operasyonel Zekâ',
      title: 'DİS Optimizasyon Platformu',
      subtitle: "Türkiye'deki Depozito İade Sistemi'nin (DİS) sahadaki operasyonel verimliliğini artırmak amacıyla geliştirilen rota optimizasyon ve analiz platformu.",
      cta: 'Keşfet',
      secondaryCta: 'Demo Talep Et'
    },
    about: {
      title: 'Proje Kapsamı ve Amacı',
      description: 'Mevcut resmi DİS altyapısının yerine geçmeyi değil, üzerine bir zekâ ve optimizasyon katmanı eklemeyi hedefler. DSYS operatörleri, lojistik şirketleri ve belediyeler için tasarlanmıştır.',
      bullet1: 'Gereksiz ziyaretlerin önlenmesi',
      bullet2: 'Araç rotalarının verimli planlanması',
      bullet3: 'Saha verisinin şeffaflaştırılması'
    },
    problemSolution: {
      title: 'Neden İhtiyacımız Var?',
      problemTitle: 'Mevcut Zorluklar',
      problemDesc: 'DİM doluluklarının anlık paylaşılamaması, kullanıcıların arızalı makinelere gitmesine ve araç kapasitelerinin israf edilmesine yol açar. Geri dönüş sefer kapasitesiyle toplama operasyonel olarak zayıftır.',
      solutionTitle: 'Yenilikçi Çözüm',
      solutionDesc: 'Gerçekçi bir operasyonel zekâ katmanı. Topluluk kaynaklı durum bildirimleri, istatistiksel doluluk tahminleri ve zaman pencereli rota optimizasyonu ile desteklenen şeffaf bir sistem.'
    },
    features: {
      title: 'Temel Özellikler',
      f1_title: 'Akıllı Harita & CBS',
      f1_desc: 'Toplama noktalarını coğrafi bilgi sistemi tabanlı bir harita üzerinde anlık durumlarıyla görüntüleyin.',
      f2_title: 'Rota Optimizasyonu',
      f2_desc: 'Google OR-Tools ile zaman penceresi ve araç kapasitesini dikkate alan dinamik rota planlaması.',
      f3_title: 'Doluluk Tahmini',
      f3_desc: 'Geçmiş bildirimlere dayalı düşük/orta/yüksek riskli doluluk tahminleri (resmi veriden bağımsız).',
      f4_title: 'Anomali Tespiti',
      f4_desc: 'Hatalı veya manipülatif veri girişlerini şeffaf ve kural tabanlı olarak tespit eden uyarı motoru.',
      f5_title: 'Topluluk Katılımı',
      f5_desc: 'Android uygulaması ile kullanıcıların makine durumlarını (dolu, arızalı, çalışıyor) bildirebilmesi.',
      f6_title: 'B2B Entegrasyon',
      f6_desc: 'Resmi kurumlarla ileride kurulacak entegrasyonlara hazır, mock/simülasyon tabanlı esnek mimari.'
    },
    tech: {
      title: 'Teknolojik Altyapı',
      description: 'Gereksiz karmaşıklıktan uzak, amaca yönelik ve denetlenebilir bir teknoloji yığını.',
      db: 'PostgreSQL & PostGIS ile coğrafi veri modeli',
      opt: 'Google OR-Tools ile Rota Optimizasyonu',
      backend: 'Yalın REST API Mimari',
      mobile: 'Kotlin & Jetpack Compose (Android)'
    },
    footer: {
      rights: 'Tüm hakları saklıdır.'
    }
  },
  en: {
    nav: {
      about: 'Project Overview',
      problem: 'Problem & Solution',
      features: 'Features',
      tech: 'Architecture',
      contact: 'Contact'
    },
    hero: {
      badge: 'B2B Operational Intelligence',
      title: 'DRS Optimization Platform',
      subtitle: 'A route optimization and analytics platform designed to increase the operational efficiency of the Deposit Return System (DRS) in Turkey.',
      cta: 'Explore',
      secondaryCta: 'Request Demo'
    },
    about: {
      title: 'Scope and Objective',
      description: 'It aims to add an intelligence and optimization layer rather than replacing the existing official DRS infrastructure. Designed for operators, logistics companies, and municipalities.',
      bullet1: 'Preventing unnecessary visits',
      bullet2: 'Efficient planning of vehicle routes',
      bullet3: 'Making field data transparent'
    },
    problemSolution: {
      title: 'Why Do We Need It?',
      problemTitle: 'Current Challenges',
      problemDesc: 'Lack of real-time fill-level data leads users to broken machines and wastes vehicle capacities. Collecting with random return trip capacities is operationally weak.',
      solutionTitle: 'Innovative Solution',
      solutionDesc: 'A realistic operational intelligence layer. A transparent system supported by crowdsourced status reports, statistical fill predictions, and time-windowed route optimization.'
    },
    features: {
      title: 'Core Features',
      f1_title: 'Smart Map & GIS',
      f1_desc: 'View collection points and their current statuses on a geographic information system-based map.',
      f2_title: 'Route Optimization',
      f2_desc: 'Dynamic route planning with Google OR-Tools considering time windows and vehicle capacities.',
      f3_title: 'Fill Prediction',
      f3_desc: 'Low/medium/high risk fill predictions based on past reports (independent of official data).',
      f4_title: 'Anomaly Detection',
      f4_desc: 'A rule-based warning engine that detects faulty or manipulative data entries transparently.',
      f5_title: 'Community Engagement',
      f5_desc: 'Android app allowing users to report machine statuses (full, broken, working).',
      f6_title: 'B2B Integration',
      f6_desc: 'Flexible architecture based on mock/simulations, ready for future integrations with official institutions.'
    },
    tech: {
      title: 'Technological Infrastructure',
      description: 'A purpose-driven and auditable technology stack, free from unnecessary complexity.',
      db: 'Geographic data model with PostgreSQL & PostGIS',
      opt: 'Route Optimization with Google OR-Tools',
      backend: 'Lean REST API Architecture',
      mobile: 'Kotlin & Jetpack Compose (Android)'
    },
    footer: {
      rights: 'All rights reserved.'
    }
  }
};
