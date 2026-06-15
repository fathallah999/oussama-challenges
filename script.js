const translations = {
  de: {
    "nav.cta":"Starte die Herausforderung",
    "hero.title":"Oussamas Herausforderungen",
    "hero.subtitle":"Dein Weg zu einem besseren Körper, besserer Gesundheit und einem besseren Leben.",
    "hero.cta":"Starte die Herausforderung",
    "about.title":"Was sind Oussamas Herausforderungen?",
    "about.text":"Oussamas Herausforderungen sind eine Initiative, die junge Menschen dazu ermutigt, Sport zu treiben, sich gesund zu ernähren, Selbstdisziplin zu entwickeln und ihre persönlichen Ziele zu erreichen, um ein besseres Leben und stärkere Gesundheit zu erreichen.",
    "benefits.title":"Vorteile",
    "benefits.card1":"Verbesserung der Fitness",
    "benefits.card2":"Gesunder Gewichtsverlust",
    "benefits.card3":"Steigerung des Selbstvertrauens",
    "benefits.card4":"Aufbau langfristig positiver Gewohnheiten",
    "oussama.title":"Wer ist Oussama Ouhssaine?",
    "motivation.ar":"Erfolg entsteht nicht durch Bequemlichkeit, sondern durch Ausdauer und Disziplin.",
    "stats.title":"Herausforderungsstatistiken",
    "stats.participants":"Teilnehmer",
    "stats.challenges":"Anzahl der Herausforderungen",
    "stats.success":"Erfolgsgeschichten",
    "cta.title":"Bist du bereit, dein Leben zu verändern?",
    "cta.button":"Jetzt beitreten"
  }
};

// Add German translations for Hall
translations.de["hall.title"] = "Ruhmeshalle der Champions";
translations.de["hall.subtitle"] = "Ehrung der Teilnehmer, die Disziplin, Ausdauer und Entschlossenheit gezeigt haben.";
translations.de["hall.mohamed.status"] = "Wettbewerb läuft noch";
translations.de["hall.mohamed.desc"] = "Mohamed Fathallah setzt seinen Weg mit Entschlossenheit fort. Die endgültigen Ergebnisse des Wettbewerbs wurden noch nicht bekannt gegeben.";
translations.de["hall.progress.title"] = "Der Weg zum Erfolg geht weiter";

translations.de["hall.shared.title"] = "Gemeinsamer erster Platz";
translations.de["hall.shared.desc"] = "Die beiden Teilnehmer zeigten herausragende Leistungen und ein hohes Maß an Disziplin und Entschlossenheit während des Wettbewerbssaison.";

// WhatsApp translations
translations.de["whatsapp.title"] = "Kontaktieren Sie Oussama direkt";
translations.de["whatsapp.subtitle"] = "Für Anfragen oder zur Teilnahme an den Herausforderungen";

// Ensure WhatsApp button text/localization for Arabic remains number only; German will show the same number
document.addEventListener('DOMContentLoaded', ()=>{
  // Localize whatsapp section
  const lang = document.documentElement.lang || 'ar';
  const waTitle = document.querySelector('[data-i18n="whatsapp.title"]');
  const waSub = document.querySelector('[data-i18n="whatsapp.subtitle"]');
  if(lang === 'de'){
    if(waTitle) waTitle.textContent = translations.de['whatsapp.title'];
    if(waSub) waSub.textContent = translations.de['whatsapp.subtitle'];
  }
  // Add small safety: ensure only allowed phone number is visible in the WhatsApp button
  const waBtn = document.querySelector('.whatsapp-btn');
  if(waBtn){
    const allowed = '+4917676482420';
    waBtn.querySelector('.whatsapp-glow').textContent = allowed;
    waBtn.href = 'https://wa.me/4917676482420';
  }
});


document.addEventListener('DOMContentLoaded', ()=>{
  const loader = document.getElementById('loader');
  setTimeout(()=>{loader.style.opacity=0;loader.style.pointerEvents='none';setTimeout(()=>loader.remove(),600)},800);

  // Language toggle
  const langBtn = document.getElementById('langToggle');
  const htmlEl = document.documentElement;
  const stored = localStorage.getItem('site-lang') || 'ar';
  setLang(stored);

  langBtn.addEventListener('click', ()=>{
    const next = htmlEl.lang === 'ar' ? 'de' : 'ar';
    setLang(next);
    localStorage.setItem('site-lang', next);
  });

  // Smooth reveal
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      }
    });
  },{threshold:0.12});

  document.querySelectorAll('.reveal, .reveal-card').forEach(el=>observer.observe(el));

  // Counters
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.5});
  counters.forEach(c=>counterObserver.observe(c));

  // Special observer for Hall to trigger confetti, trophy shine and progress animation
  const hallEl = document.getElementById('hall');
  if(hallEl){
    const hallObserver = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          triggerHallEffects();
          hallObserver.unobserve(hallEl);
        }
      });
    },{threshold:0.2});
    hallObserver.observe(hallEl);
  }

  // nav links smooth scroll behavior already handled by CSS, but ensure active states
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',(e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });
});

function setLang(lang){
  const htmlEl = document.documentElement;
  if(lang === 'de'){
    htmlEl.lang = 'de'; htmlEl.dir = 'ltr';
    document.getElementById('langToggle').textContent = 'AR';
  } else {
    htmlEl.lang = 'ar'; htmlEl.dir = 'rtl';
    document.getElementById('langToggle').textContent = 'DE';
  }
  // translate keys
  document.querySelectorAll('[data-i18n]').forEach(node=>{
    const key = node.getAttribute('data-i18n');
    if(!key) return;
    if(lang==='de'){
      const val = translations.de[key];
      if(val) node.textContent = val;
    } else {
      // For Arabic, leave original content in HTML; if developer wants to override, could add translations.ar
      // Ensure specific German-only blocks are hidden/shown
    }
  });
}

function animateCount(el){
  const target = +el.getAttribute('data-target') || 0;
  const duration = 1700;
  const start = 0;
  const startTime = performance.now();
  function tick(now){
    const elapsed = now - startTime;
    const progress = Math.min(elapsed/duration,1);
    el.textContent = Math.floor(progress * (target - start) + start).toLocaleString();
    if(progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(tick);
}

function triggerHallEffects(){
  // Shine trophies (add show class already applied by reveal)
  document.querySelectorAll('.card-premium').forEach(c=>c.classList.add('show'));

  // Animate progress fill
  const fill = document.querySelector('.progress-fill');
  if(fill){
    const target = +fill.getAttribute('data-target') || 0;
    // animate width to target%
    setTimeout(()=>{fill.style.width = target + '%'},200);
  }

  // Launch confetti
  launchConfetti(40);
}

function launchConfetti(amount=30){
  const root = document.getElementById('confetti-root');
  if(!root) return;
  const colors = ['#d4af37','#0b3a66','#ffffff','#ffd66b'];
  for(let i=0;i<amount;i++){
    const el = document.createElement('div');
    el.className = 'confetti';
    el.style.left = Math.random()*100 + '%';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.transform = `translateY(-10vh) rotate(${Math.random()*360}deg)`;
    root.appendChild(el);
    // force reflow then add drop class
    requestAnimationFrame(()=>{
      el.classList.add('drop');
    });
    // remove after animation
    setTimeout(()=>{el.remove()},2500 + Math.random()*800);
  }
}
