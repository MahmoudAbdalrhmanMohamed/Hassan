import { existsSync, readFileSync } from 'node:fs'

process.env.RESUX_HALAL_REPORT_SIGNING_SECRET =
  process.env.RESUX_HALAL_REPORT_SIGNING_SECRET || "resux-halal-report-secret-32-chars-minimum-token-abc123"

// Environment and styling configuration

const PREFS_AND_SHORTCUTS_SCRIPT = `(function(){try{
  var r=document.documentElement;
  function getC(n){var m=document.cookie.match(new RegExp('(?:^|;\\\\s*)'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):'';}
  var t=getC('resux_hassan_theme')||localStorage.getItem('resux_hassan_theme')||'light';
  var k=getC('resux_hassan_accent_key')||localStorage.getItem('resux_hassan_accent_key')||'forest';
  var c=getC('resux_hassan_custom_hex')||localStorage.getItem('resux_hassan_custom_hex')||'#1B4332';
  var isDark=t==='dark';
  if(isDark){r.setAttribute('data-theme','dark');}
  var p={
    forest:{light:['#1B4332','#FFFFFF'],dark:['#34D399','#0B1510']},
    navy:{light:['#0F2942','#FFFFFF'],dark:['#60A5FA','#0B0F17']},
    amber:{light:['#9A3412','#FFFFFF'],dark:['#FBBF24','#0B0F17']},
    steel:{light:['#334155','#FFFFFF'],dark:['#94A3B8','#0B0F17']}
  };
  var acc='#1B4332',ink='#FFFFFF';
  if(isDark||k!=='forest'){
    if(k==='custom'&&c){
      acc=c;
      var h=c.replace('#','');
      if(h.length===6){
        var lum=(0.299*parseInt(h.slice(0,2),16)+0.587*parseInt(h.slice(2,4),16)+0.114*parseInt(h.slice(4,6),16))/255;
        ink=lum>0.62?'#0F172A':'#FFFFFF';
      }
    }else{
      var v=(p[k]||p.forest)[isDark?'dark':'light'];
      acc=v[0];ink=v[1];
    }
    var ch=acc.replace('#','');
    var rr=parseInt(ch.slice(0,2),16)||27,gg=parseInt(ch.slice(2,4),16)||67,bb=parseInt(ch.slice(4,6),16)||50;
    r.style.setProperty('--accent',acc);
    r.style.setProperty('--accent-ink',ink);
    r.style.setProperty('--accent-soft','rgba('+rr+','+gg+','+bb+','+(isDark?0.22:0.12)+')');
    r.style.setProperty('--accent-border','rgba('+rr+','+gg+','+bb+','+(isDark?0.45:0.28)+')');
  }
  var syncUi=function(){
    var isAr=(r.getAttribute('lang')||'ar')==='ar';
    var tl=document.getElementById('btn-theme-text');
    if(tl){tl.textContent=isAr?(t==='light'?'المظهر الداكن':'المظهر الفاتح'):(t==='light'?'Dark Mode':'Light Mode');}
    ['forest','navy','amber','steel'].forEach(function(id){
      var b=document.getElementById('swatch-'+id);
      if(b){b.className=id===k?'swatch-dot active-swatch':'swatch-dot';}
    });
    var ci=document.getElementById('custom-color-input');
    if(ci){ci.value=k==='custom'?c:(p[k]||p.forest).light[0];}
    var tm=document.querySelector('meta[name="theme-color"]');
    if(tm){tm.setAttribute('content',acc);}
  };
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',syncUi,{once:true});}else{syncUi();}
}catch(e){}})();`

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
    },
    {
      "@type": "FAQPage",
      "@id": "https://el-hassan-resux-portfolio.vercel.app/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ما هي المؤهلات العلمية والشهادات المهنية لأخصائي سلامة الغذاء الحسن محمد عبد اللاه؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "الحسن محمد عبد اللاه حاصل على بكالوريوس العلوم الزراعية من جامعة عين شمس دفعة 2024 بتقدير عام جيد، وهو أخصائي معتمد في نظم إدارة سلامة الغذاء ISO 22000:2018 ونظام الهاسب (HACCP) وممارسات التصنيع الجيد (GMP/GHP)."
          }
        },
        {
          "@type": "Question",
          "name": "ما هو الفرق العملي بين نقطة التحكم الحرجة (CCP) وبرنامج المتطلبات المسبقة التشغيلي (OPRP)؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "الـ CCP خطوة محددة يمكن قياسها بحدود حرجة رقمية فورية (مثل درجة حرارة البسترة 72°م لمدة 15 ثانية أو جهاز كشف المعادن) للقضاء التام على الخطر. أما الـ OPRP فهو تدبير أساسي للسيطرة على احتمالية دخول الخطر دون حد حرج قياسي مباشر فوري (مثل بروتوكولات النظافة والتطهير SSOPs)."
          }
        },
        {
          "@type": "Question",
          "name": "ما هي الحدود الحرجة لسلسلة التبريد وتجنب منطقة الخطر الحراري للأغذية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تمتد منطقة الخطر الحراري من 5°م إلى 60°م حيث تتكاثر البكتيريا بسرعة فائقة. تتطلب معايير سلامة الغذاء حفظ المنتجات المبردة بين 0°م و 4°م، والمجمدة عند -18°م أو أقل، والحفظ الساخن عند 60°م فأكثر."
          }
        },
        {
          "@type": "Question",
          "name": "How to contact Food Safety & QA/QC Specialist El Hassan Mohamed or download his ATS resume?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Direct contact is available via phone at +201143125143, email at hm6574062@gmail.com, or LinkedIn. Official bilingual ATS-compliant resumes in PDF and Word formats can be downloaded directly from /cv and /en/cv."
          }
        }
      ]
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
    '/__resux/runtime-client.mjs': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, must-revalidate' }
    },
    '/__resux/handlers/**': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, must-revalidate' }
    },
    '/__resux/plugins/**': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, must-revalidate' }
    },
    '/__resux/chunks/**': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' }
    },
    '/styles.css': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
    },
    '/el-hassan-*': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' }
    },
    '/El_Hassan_*': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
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
        strategy: 'lazy',
        google: [
          {
            name: 'IBM Plex Sans Arabic',
            weights: [400, 600, 700],
            display: 'swap'
          },
          {
            name: 'Readex Pro',
            weights: [600, 700],
            display: 'swap'
          },
          {
            name: 'Plus Jakarta Sans',
            weights: [400, 600, 700],
            display: 'swap'
          }
        ],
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
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'preconnect', href: 'https://www.googletagmanager.com' },
        { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/favicon.svg' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Readex+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap',
          media: 'print',
          'data-font-lazy': 'true'
        },
        { rel: 'stylesheet', href: '/tailwind.css' },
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
        {
          innerHTML: "(function(){function l(){document.querySelectorAll('link[data-font-lazy]').forEach(function(e){e.media='all';});}if(document.readyState==='complete'){l();}else{window.addEventListener('load',l,{once:true});}})();"
        },
        { type: 'application/ld+json', innerHTML: JSON_LD_GRAPH }
      ],
      noscript: [
        {
          innerHTML: '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Readex+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap">'
        }
      ],
      style: [
        {
          css: ':root { --accent: #1B4332; --accent-ink: #FFFFFF; --font-ar-body: "IBM Plex Sans Arabic", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Arabic", "Cairo", Arial, sans-serif; --font-ar-heading: "Readex Pro", "IBM Plex Sans Arabic", "Segoe UI", Arial, sans-serif; --font-en-body: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; --font-mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }',
          children: ':root { --accent: #1B4332; --accent-ink: #FFFFFF; --font-ar-body: "IBM Plex Sans Arabic", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Arabic", "Cairo", Arial, sans-serif; --font-ar-heading: "Readex Pro", "IBM Plex Sans Arabic", "Segoe UI", Arial, sans-serif; --font-en-body: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; --font-mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }'
        }
      ]
    }
  }
})
