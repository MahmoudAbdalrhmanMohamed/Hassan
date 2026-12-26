import { existsSync, readFileSync } from 'node:fs'
import { defineResuxConfig } from 'resuxjs'
import fontsModule from 'resuxjs/fonts'

process.env.RESUX_HALAL_REPORT_SIGNING_SECRET =
  process.env.RESUX_HALAL_REPORT_SIGNING_SECRET || "resux-halal-report-secret-32-chars-minimum-token-abc123"

const ENV = (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } }).process?.env || {}
const VERCEL_HOST = ENV.VERCEL_ENV === 'production'
  ? (ENV.VERCEL_PROJECT_PRODUCTION_URL || ENV.VERCEL_URL || 'el-hassan-resux-portfolio.vercel.app')
  : (ENV.VERCEL_URL || '')
const SITE_ORIGIN = VERCEL_HOST ? `https://${VERCEL_HOST}` : ''
const CANONICAL_ORIGIN = SITE_ORIGIN || 'https://el-hassan-resux-portfolio.vercel.app'
const IS_DEV = ENV.npm_lifecycle_event === 'dev'
const INLINE_TAILWIND_CSS = !IS_DEV && existsSync('public/tailwind.css')
  ? readFileSync('public/tailwind.css', 'utf8')
  : ''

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
    r.style.setProperty('--secondary',acc);
    r.style.setProperty('--secondary-soft','rgba('+rr+','+gg+','+bb+','+(isDark?0.20:0.11)+')');
    r.style.setProperty('--brass',acc);
    r.style.setProperty('--brass-soft','rgba('+rr+','+gg+','+bb+','+(isDark?0.22:0.13)+')');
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

  window.addEventListener('keydown',function(e){
    if((e.metaKey||e.ctrlKey)&&e.key&&e.key.toLowerCase()==='k'){
      e.preventDefault();
      var b=document.getElementById('btn-cmd-open');
      if(b)b.click();
    }else if(e.key==='Escape'){
      var c1=document.getElementById('btn-detail-close');
      if(c1)c1.click();
      var c2=document.getElementById('btn-cmd-close');
      if(c2)c2.click();
      var lb=document.getElementById('scope-options-listbox');
      if(lb){lb.hidden=true;lb.setAttribute('hidden','true');lb.style.display='none';}
      var bd=document.getElementById('scope-select-backdrop');
      if(bd){bd.hidden=true;bd.setAttribute('hidden','true');bd.style.display='none';}
      var trig=document.getElementById('input-inquiry-scope');
      if(trig){trig.setAttribute('aria-expanded','false');}
    }
  });

  document.addEventListener('click',function(e){
    var m=document.getElementById('rx-cmd-modal');
    if(m&&(e.target===m||(e.target&&e.target.classList&&e.target.classList.contains('rx-modal-backdrop')))){
      var cb=document.getElementById('btn-cmd-close');
      if(cb)cb.click();
    }
    var btn=e.target&&e.target.closest?e.target.closest('#btn-cmd-open,#btn-mobile-cmd'):null;
    if(btn){
      btn.classList.add('is-loading');
      var idle=btn.querySelectorAll('.cmd-icon-idle,.cmd-text-idle');
      var load=btn.querySelectorAll('.cmd-icon-loading,.cmd-text-loading');
      idle.forEach(function(el){el.classList.add('hidden');});
      load.forEach(function(el){el.classList.remove('hidden');});
      setTimeout(function(){
        btn.classList.remove('is-loading');
        idle.forEach(function(el){el.classList.remove('hidden');});
        load.forEach(function(el){el.classList.add('hidden');});
      },700);
    }
    var trigger=e.target&&e.target.closest?e.target.closest('#input-inquiry-scope'):null;
    if(trigger){
      if(trigger.disabled)return;
      var lb=document.getElementById('scope-options-listbox');
      var bd=document.getElementById('scope-select-backdrop');
      if(lb){
        var isHidden=lb.hidden||lb.getAttribute('hidden')!==null||lb.style.display==='none';
        if(isHidden){
          lb.hidden=false;lb.removeAttribute('hidden');lb.style.display='block';
          if(bd){bd.hidden=false;bd.removeAttribute('hidden');bd.style.display='block';}
          trigger.setAttribute('aria-expanded','true');
        }else{
          lb.hidden=true;lb.setAttribute('hidden','true');lb.style.display='none';
          if(bd){bd.hidden=true;bd.setAttribute('hidden','true');bd.style.display='none';}
          trigger.setAttribute('aria-expanded','false');
        }
      }
      return;
    }
    var bdClick=e.target&&e.target.id==='scope-select-backdrop';
    if(bdClick){
      var lb2=document.getElementById('scope-options-listbox');
      var bd2=document.getElementById('scope-select-backdrop');
      var trig2=document.getElementById('input-inquiry-scope');
      if(lb2){lb2.hidden=true;lb2.setAttribute('hidden','true');lb2.style.display='none';}
      if(bd2){bd2.hidden=true;bd2.setAttribute('hidden','true');bd2.style.display='none';}
      if(trig2){trig2.setAttribute('aria-expanded','false');}
      return;
    }
    var opt=e.target&&e.target.closest?e.target.closest('#scope-options-listbox button[role="option"]'):null;
    if(opt){
      var id=opt.getAttribute('data-scope-id');
      var label=opt.getAttribute('data-scope-label');
      var desc=opt.getAttribute('data-scope-desc');
      if(id){
        var sel=document.getElementById('native-scope-select');
        if(sel){
          sel.value=id;
          for(var i=0;i<sel.options.length;i++){sel.options[i].selected=(sel.options[i].value===id);}
        }
        var lblEl=document.getElementById('scope-trigger-label');
        if(lblEl&&label){lblEl.textContent=label;}
        var descEl=document.getElementById('scope-trigger-desc');
        if(descEl&&desc){descEl.textContent=desc;}
        var lb3=document.getElementById('scope-options-listbox');
        if(lb3){lb3.hidden=true;lb3.setAttribute('hidden','true');lb3.style.display='none';}
        var bd3=document.getElementById('scope-select-backdrop');
        if(bd3){bd3.hidden=true;bd3.setAttribute('hidden','true');bd3.style.display='none';}
        var trig3=document.getElementById('input-inquiry-scope');
        if(trig3){trig3.setAttribute('aria-expanded','false');}
      }
    }
  });

  var preloadResux=function(){
    try{
      if(window.__RESUX__&&window.__RESUX__.modules){
        Object.values(window.__RESUX__.modules).forEach(function(url){
          if(!url||document.querySelector('link[href="'+url+'"]'))return;
          var l=document.createElement('link');
          l.rel='modulepreload';
          l.href=url;
          document.head.appendChild(l);
        });
      }
    }catch(e){}
  };
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',preloadResux,{once:true});}else{preloadResux();}
}catch(e){}})();`

const JSON_LD_GRAPH = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://el-hassan-resux-portfolio.vercel.app/#website",
      "url": "https://el-hassan-resux-portfolio.vercel.app/",
      "name": "الحسن محمد عبد الله عبد الغني | أخصائي توكيد وجودة الأغذية وسلامة الغذاء",
      "alternateName": "El Hassan Mohamed Abd Alla | Official Food Safety & QA/QC Portfolio",
      "description": "الموقع الرسمي والسيرة الذاتية القياسية لأخصائي جودة وسلامة الغذاء الحسن محمد عبد الله عبد الغني — نظم ISO 22000:2018 و HACCP و PRPs و GMP و GHP.",
      "inLanguage": ["ar-EG", "en-US"],
      "publisher": { "@id": "https://el-hassan-resux-portfolio.vercel.app/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://el-hassan-resux-portfolio.vercel.app/#person",
      "name": "الحسن محمد عبد الله عبد الغني",
      "alternateName": [
        "El Hassan Mohamed Abd Alla Abd ElGhani",
        "El Hassan Mohamed",
        "Alhassan Mohamed",
        "الحسن محمد"
      ],
      "jobTitle": [
        "أخصائي توكيد وجودة الأغذية وسلامة الغذاء",
        "Food Safety & Quality Assurance (QA/QC) Specialist"
      ],
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Food Safety & Quality Assurance Specialist",
        "occupationalCategory": "Quality Assurance & Food Safety",
        "description": "Specialist in Food Safety Management Systems (FSMS), ISO 22000:2018, ISO 50001:2018, ISO 14001, HACCP, PRPs, GMP, and GHP."
      },
      "description": "خريج كلية الزراعة جامعة عين شمس (2024) وأخصائي توكيد وجودة الأغذية وسلامة الغذاء معتمد في نظم ISO 22000:2018 و ISO 50001 و ISO 14001 و HACCP و PRPs و GMP و GHP بالجيزة والقاهرة الكبرى.",
      "image": "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
      "mainEntityOfPage": "https://el-hassan-resux-portfolio.vercel.app/",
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
      "homeLocation": {
        "@type": "Place",
        "name": "Giza, Greater Cairo, Egypt",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 30.0131,
          "longitude": 31.2089
        }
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
          "name": "ISO 50001:2018 & ISO 14001 – Energy & Environmental Management Systems"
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
        "ISO 50001:2018 & ISO 14001",
        "HACCP 7 Principles & Critical Control Points (CCPs)",
        "Egyptian National Food Safety Authority (NFSA) Compliance",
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
          "name": "ما هي المؤهلات العلمية والشهادات المهنية لأخصائي سلامة الغذاء الحسن محمد عبد الله عبد الغني؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "الحسن محمد عبد الله عبد الغني حاصل على بكالوريوس العلوم الزراعية من جامعة عين شمس دفعة 2024، وهو أخصائي معتمد في نظم إدارة سلامة الغذاء ISO 22000:2018 ونظم ISO 50001 و ISO 14001 ونظام الهاسب (HACCP) وممارسات التصنيع والنظافة الجيدة (GMP/GHP)."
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
          "name": "How to contact Food Safety & QA/QC Specialist El Hassan Mohamed Abd Alla or download his ATS resume?",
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
    viewTransition: false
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
    '/__resux/middleware/**': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, must-revalidate' }
    },
    '/__resux/vue-islands/**': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, must-revalidate' }
    },
    '/__resux/chunks/**': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' }
    },
    '/__resux/image': {
      headers: { 'cache-control': 'public, max-age=31536000, s-maxage=31536000, immutable' }
    },
    '/tailwind.css': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' }
    },
    '/styles.css': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
    },
    '/el-hassan-*': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' }
    },
    '/og-*.png': {
      headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400, must-revalidate' }
    },
    '/favicon*': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
    },
    '/apple-touch-icon.png': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
    },
    '/El_Hassan_*': {
      headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' }
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: SITE_ORIGIN,
      canonicalOrigin: CANONICAL_ORIGIN,
      image: {
        format: 'webp',
        quality: 84,
        densities: [1, 2]
      }
    }
  },
  modules: [
    [
      fontsModule,
      {
        strategy: 'preload',
        deferUntilPageLoad: true,
        preconnect: true,
        families: [
          { name: 'JetBrains Mono', provider: 'local', strategy: 'eager', display: 'block', faces: [
            { src: '/fonts/jetbrains-mono-latin-variable.woff2', weight: '400 600', display: 'block', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD', preload: true }
          ] },
          { name: 'IBM Plex Sans Arabic', provider: 'local', strategy: 'eager', display: 'block', faces: [
            { src: '/fonts/ibm-plex-sans-arabic-arabic-00b30d.woff2', weight: 400, display: 'block', unicodeRange: 'U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1', preload: true },
            { src: '/fonts/ibm-plex-sans-arabic-latin-b9f686.woff2', weight: 400, display: 'block', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD', preload: true },
            { src: '/fonts/ibm-plex-sans-arabic-arabic-dda025.woff2', weight: 600, display: 'block', unicodeRange: 'U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1', preload: true },
            { src: '/fonts/ibm-plex-sans-arabic-latin-5344fa.woff2', weight: 600, display: 'block', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD', preload: true },
            { src: '/fonts/ibm-plex-sans-arabic-arabic-5ab42d.woff2', weight: 700, display: 'block', unicodeRange: 'U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1' },
            { src: '/fonts/ibm-plex-sans-arabic-latin-a39bac.woff2', weight: 700, display: 'block', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }
          ] },
          { name: 'Readex Pro', provider: 'local', strategy: 'eager', display: 'block', faces: [
            { src: '/fonts/readex-pro-arabic-982df5.woff2', weight: 600, display: 'block', unicodeRange: 'U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1', preload: true },
            { src: '/fonts/readex-pro-latin-f0cddb.woff2', weight: 600, display: 'block', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
            { src: '/fonts/readex-pro-arabic-982df5.woff2', weight: 700, display: 'block', unicodeRange: 'U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1' },
            { src: '/fonts/readex-pro-latin-f0cddb.woff2', weight: 700, display: 'block', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }
          ] }
        ],
        google: [
          { name: 'Plus Jakarta Sans', weights: [400, 600, 700] }
        ]
      }
    ],
    'resuxjs/i18n',
    'security'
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
      title: 'الحسن محمد عبد الله عبد الغني | أخصائي توكيد وجودة الأغذية وسلامة الغذاء (ISO 22000, HACCP, GMP)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'الحسن محمد عبد الله عبد الغني — El Hassan Mohamed Abd Alla Abd ElGhani' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'geo.region', content: 'EG-GZ' },
        { name: 'geo.placename', content: 'Giza, Egypt' },
        { name: 'geo.position', content: '30.0131;31.2089' },
        { name: 'ICBM', content: '30.0131, 31.2089' },
        { name: 'google-site-verification', content: 'googlecc11456c182b76e5' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://www.googletagmanager.com' },
        { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        ...(INLINE_TAILWIND_CSS ? [] : [{ rel: 'stylesheet', href: '/tailwind.css' }]),
        { rel: 'alternate', type: 'text/plain', title: 'LLMs Dossier', href: `${CANONICAL_ORIGIN}/llms.txt` },
        { rel: 'alternate', type: 'application/json', title: 'Structured Food Safety & QA Portfolio API', href: `${CANONICAL_ORIGIN}/api/portfolio` }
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
        ...(INLINE_TAILWIND_CSS
          ? [{ id: 'resux-tailwind-inline', textContent: INLINE_TAILWIND_CSS }]
          : []),
        {
          textContent: ':root { --accent: #1B4332; --accent-ink: #FFFFFF; --font-ar-body: "IBM Plex Sans Arabic", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Arabic", "Cairo", Arial, sans-serif; --font-ar-heading: "Readex Pro", "IBM Plex Sans Arabic", "Segoe UI", Arial, sans-serif; --font-en-body: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; --font-mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }'
        }
      ]
    }
  }
})
