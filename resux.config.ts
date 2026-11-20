process.env.RESUX_HALAL_REPORT_SIGNING_SECRET =
  process.env.RESUX_HALAL_REPORT_SIGNING_SECRET || "resux-halal-report-secret-32-chars-minimum-token-abc123"

const PREFS_AND_SHORTCUTS_SCRIPT = `(function(){try{var r=document.documentElement;function getC(n){var m=document.cookie.match(new RegExp('(?:^|;\\\\s*)'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):'';}var t=getC('resux_hassan_theme')||localStorage.getItem('resux_hassan_theme')||'light';var k=getC('resux_hassan_accent_key')||localStorage.getItem('resux_hassan_accent_key')||'forest';var c=getC('resux_hassan_custom_hex')||localStorage.getItem('resux_hassan_custom_hex')||'#1B4332';var isDark=t==='dark';if(isDark){r.setAttribute('data-theme','dark');}var p={forest:{light:['#1B4332','#FFFFFF'],dark:['#34D399','#0B1510']},navy:{light:['#0F2942','#FFFFFF'],dark:['#60A5FA','#0B0F17']},amber:{light:['#9A3412','#FFFFFF'],dark:['#FBBF24','#0B0F17']},steel:{light:['#334155','#FFFFFF'],dark:['#94A3B8','#0B0F17']}};var acc='#1B4332',ink='#FFFFFF';if(isDark||k!=='forest'){if(k==='custom'&&c){acc=c;var h=c.replace('#','');if(h.length===6){var lum=(0.299*parseInt(h.slice(0,2),16)+0.587*parseInt(h.slice(2,4),16)+0.114*parseInt(h.slice(4,6),16))/255;ink=lum>0.62?'#0F172A':'#FFFFFF';}}else{var v=(p[k]||p.forest)[isDark?'dark':'light'];acc=v[0];ink=v[1];}var ch=acc.replace('#','');var rr=parseInt(ch.slice(0,2),16)||27,gg=parseInt(ch.slice(2,4),16)||67,bb=parseInt(ch.slice(4,6),16)||50;r.style.setProperty('--accent',acc);r.style.setProperty('--accent-ink',ink);r.style.setProperty('--accent-soft','rgba('+rr+','+gg+','+bb+','+(isDark?0.22:0.12)+')');r.style.setProperty('--accent-border','rgba('+rr+','+gg+','+bb+','+(isDark?0.45:0.28)+')');var tm=document.querySelector('meta[name="theme-color"]');if(tm){tm.setAttribute('content',acc);}}}catch(e){}})();`

const JSON_LD_GRAPH = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://el-hassan-resux-portfolio.vercel.app/#website",
      "url": "https://el-hassan-resux-portfolio.vercel.app/",
      "name": "الحسن محمد عبد اللاه | أخصائي جودة وسلامة الأغذية",
      "alternateName": "El Hassan Mohamed | Food Safety & QA/QC Portfolio",
      "inLanguage": ["ar-EG", "en-US"],
      "publisher": { "@id": "https://el-hassan-resux-portfolio.vercel.app/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://el-hassan-resux-portfolio.vercel.app/#person",
      "name": "الحسن محمد عبد اللاه عبد الغني",
      "alternateName": [
        "El Hassan Mohamed Abd Alla Abd ElGhani",
        "El Hassan Mohamed",
        "Alhassan Mohamed",
        "الحسن محمد"
      ],
      "jobTitle": "Food Safety & Quality Assurance (QA/QC) Specialist",
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Food Safety & Quality Assurance Specialist",
        "occupationalCategory": "Quality Assurance & Food Safety",
        "description": "Specialist in Food Safety Management Systems (FSMS), ISO 22000:2018, ISO 50001:2018, ISO 14001, HACCP, PRPs, GMP, and GHP."
      },
      "description": "خريج كلية الزراعة جامعة عين شمس (2024) وأخصائي توكيد وجودة الأغذية وسلامة الغذاء معتمد في نظم ISO 22000:2018 و ISO 50001 و ISO 14001 و HACCP و PRPs و GMP و GHP بالجيزة والقاهرة الكبرى.",
      "image": "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
      "url": "https://el-hassan-resux-portfolio.vercel.app/",
      "sameAs": [
        "https://www.linkedin.com/in/alhassan-mohamed-184a8a286/"
      ],
      "email": "mailto:hm6574062@gmail.com",
      "telephone": "+201143125143",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Giza",
        "addressRegion": "Giza Governorate",
        "addressCountry": "EG"
      },
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Ain Shams University",
        "sameAs": "https://asu.edu.eg/"
      },
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "degree",
          "name": "Bachelor of Science in Agriculture (Ain Shams University, 2024)"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "name": "ISO 22000:2018 – Food Safety Management Systems (FSMS)"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "name": "HACCP & Prerequisite Programs (PRPs)"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "name": "Good Manufacturing Practices (GMP) & Good Hygiene Practices (GHP)"
        }
      ],
      "knowsAbout": [
        "Food Safety Management Systems (FSMS)",
        "ISO 22000:2018 & FSSC 22000",
        "HACCP 7 Principles & Critical Control Points (CCPs)",
        "Biological, Chemical, Physical & Allergen Hazard Analysis",
        "Root Cause Analysis (RCA) & CAPA Procedures",
        "Sanitation Standard Operating Procedures (SSOPs)",
        "Cold Chain & Temperature Danger Zone Management",
        "Poultry Production & Biosecurity Protocols"
      ],
      "knowsLanguage": ["ar-EG", "en-US"]
    }
  ]
})

export default defineResuxConfig({
  deploy: {
    target: "auto"
  },
  router: {
    viewTransition: true
  },
  routeRules: {
    '/**': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400, must-revalidate' }
    },
    '/api/**': {
      headers: { 'cache-control': 'no-store' }
    },
    '/styles.css': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
    },
    '/el-hassan-*': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' }
    }
  },
  modules: [
    'resuxjs/i18n',
    'security',
    [
      'resuxjs/fonts',
      {
        autoScan: false,
        preconnect: true,
        strategy: 'preload',
        families: [
          {
            name: 'IBM Plex Sans Arabic',
            provider: 'google',
            weights: [400, 600, 700],
            display: 'swap',
            fallbacks: ['Arial']
          },
          {
            name: 'Readex Pro',
            provider: 'google',
            weights: [600, 700],
            display: 'swap',
            fallbacks: ['Arial']
          },
          {
            name: 'Plus Jakarta Sans',
            provider: 'google',
            weights: [400, 600, 700],
            display: 'swap',
            fallbacks: ['Arial']
          }
        ]
      }
    ]
  ],
  i18n: {
    defaultLocale: 'ar',
    fallbackLocale: 'ar',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'ar', name: 'العربية', dir: 'rtl' },
      { code: 'en', name: 'English', dir: 'ltr' }
    ]
  },
  app: {
    head: {
      title: 'الحسن محمد عبد اللاه | أخصائي توكيد وجودة الأغذية وسلامة الغذاء (ISO 22000, HACCP, GMP)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'الملف المهني الرسمي والسيرة الذاتية للحسن محمد عبد اللاه عبد الغني — خريج كلية الزراعة جامعة عين شمس (2024) وأخصائي توكيد وجودة الأغذية ونظم سلامة الغذاء (ISO 22000, ISO 50001, ISO 14001, HACCP, PRPs, GMP, GHP) بالجيزة ومصر.'
        },
        { name: 'author', content: 'El Hassan Mohamed Abd Alla Abd ElGhani' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'theme-color', content: '#1B4332' },
        { name: 'geo.region', content: 'EG-GZ' },
        { name: 'geo.placename', content: 'Giza, Egypt' },
        { name: 'geo.position', content: '30.0131;31.2089' },
        { name: 'ICBM', content: '30.0131, 31.2089' },
        { name: 'google-site-verification', content: 'googlecc11456c182b76e5' },
        { property: 'og:type', content: 'profile' },
        { property: 'og:site_name', content: 'El Hassan Mohamed Portfolio' },
        { property: 'og:image', content: 'https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg' },
        { property: 'og:image:width', content: '887' },
        { property: 'og:image:height', content: '1024' },
        { property: 'og:image:type', content: 'image/jpeg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://www.googletagmanager.com' },
        { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/favicon.svg' },
        { rel: 'stylesheet', href: '/styles.css' },
        { rel: 'alternate', type: 'text/plain', title: 'LLMs Dossier', href: '/llms.txt' }
      ],
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-G1N6SFKGQG',
          async: true
        },
        {
          innerHTML: "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-G1N6SFKGQG');"
        },
        { innerHTML: PREFS_AND_SHORTCUTS_SCRIPT },
        { type: 'application/ld+json', innerHTML: JSON_LD_GRAPH }
      ],
      style: [
        {
          textContent: ':root { --accent: #1B4332; --accent-ink: #FFFFFF; }'
        }
      ]
    }
  }
})
