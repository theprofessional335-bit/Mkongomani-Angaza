document.addEventListener('DOMContentLoaded', ()=>{
  // configuration
  const backendUrl = window.BACKEND_URL || '/api/contact';

  // year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', ()=>{
      const opened = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!opened));
      const ul = nav.querySelector('ul');
      if(ul) ul.style.display = opened ? 'none' : 'flex';
    });
  }

  const themeToggle = document.getElementById('theme-toggle');
  function applyTheme(theme){
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    if(themeToggle) themeToggle.textContent = isDark ? 'Mode clair' : 'Mode sombre';
    localStorage.setItem('site_theme', theme);
  }

  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const savedTheme = localStorage.getItem('site_theme') || preferredTheme;
  applyTheme(savedTheme);

  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
    });
  }

  // form handler (posts to backend)
  const form = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  function showFormFeedback(message, type){
    if(!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.className = 'form-feedback visible ' + type;
  }

  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const website = form.website.value.trim();
      if(!name || !email || !subject || !message){
        showFormFeedback('Veuillez remplir tous les champs.', 'error');
        return;
      }
      if(website){
        showFormFeedback('Validation anti-spam refusée.', 'error');
        return;
      }

      try{
        const resp = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message, website })
        });
        const data = await resp.json();
        if(resp.ok && data.ok){
          showFormFeedback('Merci '+name+' — votre message a été envoyé. Vous allez être redirigé.', 'success');
          form.reset();
          setTimeout(()=>{
            window.location.href = `merci.html?name=${encodeURIComponent(name)}`;
          }, 1200);
        }else{
          showFormFeedback('Erreur : '+(data.error || resp.statusText), 'error');
        }
      }catch(err){
        console.error(err);
        showFormFeedback('Impossible de contacter le serveur. Vérifiez que le backend est démarré.', 'error');
      }
    });
  }

  const backToTop = document.getElementById('back-to-top');
  if(backToTop){
    backToTop.addEventListener('click', ()=>{
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const shareWhatsapp = document.getElementById('share-whatsapp');
  const shareTelegram = document.getElementById('share-telegram');
  const shareMessage = encodeURIComponent('Découvrez Mkongomani Angaza : une plateforme d\'éveil spirituel et patriotique au service de la RDC.');
  const shareUrl = encodeURIComponent(window.location.origin + window.location.pathname);
  if(shareWhatsapp){
    shareWhatsapp.href = `https://wa.me/?text=${shareMessage}%20${shareUrl}`;
  }
  if(shareTelegram){
    shareTelegram.href = `https://t.me/share/url?url=${shareUrl}&text=${shareMessage}`;
  }

  const scrollAnimated = document.querySelectorAll('.animate-on-scroll');
  if(scrollAnimated.length){
    const revealObserver = new IntersectionObserver((entries, observer)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    scrollAnimated.forEach(el => revealObserver.observe(el));
  }

  // --- Translations (local) -------------------------------------------------
  const translations = {
    fr: {
      nav_mission: 'Mission',
      nav_activities: 'Activités',
      nav_contact: 'Contact',
      hero_title: 'Mkongomani Angaza est une plateforme d\'éveil spirituel, patriotique et prophétique dédiée à la révélation et à l\'accomplissement de la destinée glorieuse de la République Démocratique du Congo.',
      verse: '« Lève-toi, brille… » — Esaïe 60:1',
      lead: 'À travers des enseignements, des temps de prière, des réflexions stratégiques et des messages d\'espérance, nous œuvrons pour l\'émergence d\'une génération consciente de sa mission, engagée pour la transformation de la nation et l\'accomplissement du dessein de Dieu pour le Congo et les nations. JÉSUS CHRIST EST LE ROI DE LA RDC.',
      join_btn: 'Nous rejoindre / Faire un don',
      mission_title: 'Notre mission',
      mission_text: 'Notre objectif est spirituel et social : annoncer le message d\'espérance contenu dans Esaïe 60:1 et soutenir les personnes et familles vulnérables par des actions concrètes (aide, éducation, santé).',
      activities_title: 'Activités principales',
      activities_1: 'Aide alimentaire et distribution de colis',
      activities_2: 'Programmes d\'éducation et alphabétisation',
      activities_3: 'Soutien aux orphelinats et familles vulnérables',
      activities_4: 'Soins de santé de base et campagnes de sensibilisation',
      activities_5: 'Rencontres spirituelles et enseignements bibliques',
      contact_title: 'Contact',
      contact_prompt: 'Pour nous joindre : utilisez le formulaire ci-dessous, écrivez-nous ou appelez directement.',
      form_name: 'Nom',
      form_email: 'Email',
      form_message: 'Message',
      form_subject: 'Objet',
      placeholder_subject: 'Objet',
      thank_you_title: 'Merci pour votre message !',
      thank_you_text: 'Nous avons bien reçu votre demande et nous reviendrons vers vous rapidement.',
      thank_you_back: 'Retour à l’accueil',
      send_btn: 'Envoyer',
      whatsapp_button: 'WhatsApp +243 97 195 9842',
      address_note: 'Adresse: Kinshasa, RDC — Email: contact@congolais-eclaire.org (exemple)',
      footer_brand: 'CONGOLAIS ECLAIRE',
      footer_copyright: 'Tous droits réservés.',
      footer_verse: 'Esaïe 60:1',
      contact_heading: 'Contact / Contacts',
      whatsapp_text: 'WhatsApp',
      telegram_text: 'Telegram',
      phone_icon: 'Téléphone',
      whatsapp_icon: 'WhatsApp',
      telegram_icon: 'Telegram',
      choose_language: 'Choisir la langue',
      placeholder_name: 'Nom',
      placeholder_email: 'Email',
      placeholder_message: 'Message'
    },
    ln: {
      nav_mission: 'Misyon',
      nav_activities: 'Makambo',
      nav_contact: 'Kokanisa',
      hero_title: 'Mkongomani Angaza ezali plateforme ya koyebisa mpiko mpe lisanga ya ekolo na RDC',
      verse: '"Luka, bonga; pona luzingu na bino ezali koya, mpe bolai ya Nkolo ekokima na bino." — Esaïe 60:1',
      lead: 'CONGOLAIS ECLAIRE ezali lisanga ya kosunga bato mpe koteya malako ya esengo na RDC.',
      join_btn: 'Kokanga / Kopesa libaku',
      mission_title: 'Misyon na biso',
      mission_text: 'Misyon na biso ezali kolobela mpe kosunga bato ya moke, kopesa mabongisi ya bomoi mpe koyebisa malamu ya Nzambe.',
      activities_title: 'Mikolo ya misala',
      activities_1: 'Kosunga na libela mpe kopesa biloko ya kolya',
      activities_2: 'Programes ya boyekoli',
      activities_3: 'Kosunga esengeli mpe bana oyo bazali na mpasi',
      activities_4: 'Bokoli ya misala ya elimo mpe kopesa mateya ya bokono',
      activities_5: 'Bokutanisaka ya limemya mpe boyekoli ya Bibli',
      contact_title: 'Kokanisa',
      contact_prompt: 'Olingi kosunga to koloba na biso? Tandamaka na formulaire to telefone:',
      form_name: 'Kombo',
      form_email: 'Email',
      form_message: 'Makaleli / Mokanda',
      form_subject: 'Likambo',
      placeholder_subject: 'Likambo',
      thank_you_title: 'Matondo mpo na mokano na bino !',
      thank_you_text: 'Tolongi mokano na bino mpe tokobima na bino na ntango oyo ekoki.',
      thank_you_back: 'Waruka na libanda',
      send_btn: 'Tuma',
      whatsapp_button: 'WhatsApp +243 97 195 9842',
      address_note: 'Adresi: Kinshasa, RDC — Email: contact@congolais-eclaire.org (mfano)',
      footer_brand: 'CONGOLAIS ECLAIRE',
      footer_copyright: 'Biloko nyonso bisengeli komonisa',
      footer_verse: 'Esaïe 60:1',
      contact_heading: 'Kokanisa / Bakokanisi',
      whatsapp_text: 'WhatsApp',
      telegram_text: 'Telegram',
      phone_icon: 'Telefone',
      whatsapp_icon: 'WhatsApp',
      telegram_icon: 'Telegram',
      choose_language: 'Pona kolanda lokola',
      placeholder_name: 'Kombo',
      placeholder_email: 'Email',
      placeholder_message: 'Mokanda'
    },
    sw: {
      nav_mission: 'Dhamira',
      nav_activities: 'Shughuli',
      nav_contact: 'Mawasiliano',
      hero_title: 'Mkongomani Angaza ni jukwaa la kuhamasisha imani na maendeleo ya Jamhuri ya Kidemokrasia ya Kongo',
      verse: '"Inuka, ung\'ae; maana nuru yako imekuja, na utukufu wa BWANA umetukuka juu yako." — Isaya 60:1',
      lead: 'CONGOLAIS ECLAIRE ni taasisi ya hisani inayosaidia jamii za Jamhuri ya Kidemokrasia ya Kongo.',
      join_btn: 'Jiunge / Toa msaada',
      mission_title: 'Dhamira Yetu',
      mission_text: 'Dhamira yetu ni kueneza matumaini ya Kiyahudi na kusaidia wenye uhitaji kupitia huduma za kijamii na elimu.',
      activities_title: 'Shughuli Muhimu',
      activities_1: 'Msaada wa chakula na usambazaji',
      activities_2: 'Programu za elimu na ujuzi',
      activities_3: 'Kusaidia watoto yatima na familia maskini',
      activities_4: 'Huduma za afya msingi na uhamasisho',
      activities_5: 'Mikutano ya kiroho na mafundisho ya Biblia',
      contact_title: 'Mawasiliano',
      contact_prompt: 'Ili kujiunga, kushirikiana au kutoa msaada, tumia fomu hapa chini au wasiliana nasi kwa simu:',
      form_name: 'Jina',
      form_email: 'Barua pepe',
      form_message: 'Ujumbe',
      form_subject: 'Kichwa cha habari',
      placeholder_subject: 'Kichwa cha habari',
      thank_you_title: 'Asante kwa ujumbe wako !',
      thank_you_text: 'Tumepokea maombi yako na tutarudi kwako haraka iwezekanavyo.',
      thank_you_back: 'Rudi kwenye ukurasa mkuu',
      send_btn: 'Tuma',
      whatsapp_button: 'WhatsApp +243 97 195 9842',
      address_note: 'Anuani: Kinshasa, RDC — Email: contact@congolais-eclaire.org (mfano)',
      footer_brand: 'CONGOLAIS ECLAIRE',
      footer_copyright: 'Haki zote zimehifadhiwa',
      footer_verse: 'Isaya 60:1',
      contact_heading: 'Mawasiliano / Wasiliano',
      whatsapp_text: 'WhatsApp',
      telegram_text: 'Telegram',
      phone_icon: 'Simu',
      whatsapp_icon: 'WhatsApp',
      telegram_icon: 'Telegram',
      choose_language: 'Chagua lugha',
      placeholder_name: 'Jina',
      placeholder_email: 'Barua pepe',
      placeholder_message: 'Ujumbe'
    },
    kg: {
      nav_mission: 'Misyon',
      nav_activities: 'Misala',
      nav_contact: 'Kontakt',
      hero_title: 'Mkongomani Angaza kele platforma ya kusadisa mpangi ya bosolo mpe matondo na RDC',
      verse: '"Tika, tula; ntango ya monene eye kele na nse, mpe ntwala ya Nzambi ekobuka na bino." — Esaïe 60:1',
      lead: 'CONGOLAIS ECLAIRE kele ngunga ya kusadisa bato mpe kotatola bomoi na RDC.',
      join_btn: 'Kendisa / Sunga',
      mission_title: 'Misyon na beto',
      mission_text: 'Misyon na beto kele kopesa luzingu mpe kosunga bazali na mabe na kati ya ekolo.',
      activities_title: 'Misala ya liboso',
      activities_1: 'Kosunga na bilei mpe kopesa biloko',
      activities_2: 'Program ya boyekoli',
      activities_3: 'Kosunga ba orfelina mpe familia',
      activities_4: 'Bosoli ya mingi ya moke na mateya ya sante',
      activities_5: 'Kutanisa spiritual mpe mateya ya Biblia',
      contact_title: 'Kontakt',
      contact_prompt: 'Olingi kosangana to kosunga? Sala formulaire to telefone :',
      form_name: 'Nkombo',
      form_email: 'Email',
      form_message: 'Makanisi',
      form_subject: 'Lusitu',
      placeholder_subject: 'Lusitu',
      thank_you_title: 'Matondo pona mukanda na nge !',
      thank_you_text: 'Tuzolili mukanda na nge mpe tokomina koyoka bino soki lelo bosalaka.',
      thank_you_back: 'Lenda na esika ya liboso',
      send_btn: 'Tuma',
      whatsapp_button: 'WhatsApp +243 97 195 9842',
      address_note: 'Adresi: Kinshasa, RDC — Email: contact@congolais-eclaire.org (mfano)',
      footer_brand: 'CONGOLAIS ECLAIRE',
      footer_copyright: 'Bisalu nyonso bilandaka',
      footer_verse: 'Esaïe 60:1',
      contact_heading: 'Kontakt / Ba kontakt',
      whatsapp_text: 'WhatsApp',
      telegram_text: 'Telegram',
      phone_icon: 'Telefone',
      whatsapp_icon: 'WhatsApp',
      telegram_icon: 'Telegram',
      choose_language: 'Tia lokasa',
      placeholder_name: 'Nkombo',
      placeholder_email: 'Email',
      placeholder_message: 'Makanisi'
    },
    lua: {
      nav_mission: 'Mison',
      nav_activities: 'Misala',
      nav_contact: 'Kokana',
      hero_title: 'Mkongomani Angaza kele platforma ya kusadisa bomoto mpe bokonzi ya Nzambe na RDC',
      verse: '"Tula, tia libela; luxo lya nge luti, mpe lobiko ya N\'ZAMBI ekaluka na nge." — Esaïe 60:1',
      lead: 'CONGOLAIS ECLAIRE kele lisanga ya kosunga mpe koteya mpo na bomoi ya bato na RDC.',
      join_btn: 'Bangana / Pesa libaku',
      mission_title: 'Mison na beto',
      mission_text: 'Mison na beto kele kopesa koyekola mpe kosunga bato oyo bazali na mpasi.',
      activities_title: 'Misala ya bo',
      activities_1: 'Kosunga na bilei mpe kopesa biloko',
      activities_2: 'Program ya boyekoli',
      activities_3: 'Kosunga bana ya bolukutuku mpe bamama',
      activities_4: 'Mateya ya bokolo mpe sante',
      activities_5: 'Kutanisa ya limemya mpe mateya ya Biblia',
      contact_title: 'Kokana',
      contact_prompt: 'Olingi kosunga to kosangana? Toluka na formulaire to telefone :',
      form_name: 'Nkombo',
      form_email: 'Email',
      form_message: 'Mokanda',
      form_subject: 'Mpusha',
      placeholder_subject: 'Mpusha',
      thank_you_title: 'Matondo mpo na mokanda na nge !',
      thank_you_text: 'Tomemaki mokanda na nge mpe tokokweyana na nge na ntangu mokuse.',
      thank_you_back: 'Kendeka na lolenge ya liboso',
      send_btn: 'Tuma',
      whatsapp_button: 'WhatsApp +243 97 195 9842',
      address_note: 'Adresi: Kinshasa, RDC — Email: contact@congolais-eclaire.org (mfano)',
      footer_brand: 'CONGOLAIS ECLAIRE',
      footer_copyright: 'Biso nyonso batesa',
      footer_verse: 'Esaïe 60:1',
      contact_heading: 'Kokana / Bakokana',
      whatsapp_text: 'WhatsApp',
      telegram_text: 'Telegram',
      phone_icon: 'Telefone',
      whatsapp_icon: 'WhatsApp',
      telegram_icon: 'Telegram',
      choose_language: 'Tia lukongo',
      placeholder_name: 'Nkombo',
      placeholder_email: 'Email',
      placeholder_message: 'Mokanda'
    }
  };

  function setLanguage(lang){
    const dict = translations[lang] || translations.fr;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(key && dict[key]) el.textContent = dict[key];
    });
    // placeholders (if any)
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
      const key = el.getAttribute('data-i18n-placeholder');
      if(key && dict[key]) el.placeholder = dict[key];
    });
    // mark active
    // update select if present
    const sel = document.getElementById('lang-select');
    if(sel) sel.value = lang;
    document.querySelectorAll('.lang-btn').forEach(b=> b.classList.toggle('active', b.getAttribute('data-lang')===lang));
    localStorage.setItem('site_lang', lang);
  }

  // wire up select to local translations
  const langSelect = document.getElementById('lang-select');
  // animate counts in the stats section when visible
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('.stats');
  function animateCount(el){
    const target = parseInt(el.getAttribute('data-count') || '0', 10);
    const duration = 1800;
    const startTime = performance.now();
    function step(now){
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = target >= 1000 ? value.toLocaleString('fr-FR') : value;
      if(progress < 1) requestAnimationFrame(step);
      else el.textContent = target >= 1000 ? target.toLocaleString('fr-FR') : target;
    }
    requestAnimationFrame(step);
  }
  if(statsSection && statNumbers.length){
    const observer = new IntersectionObserver((entries, obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          statNumbers.forEach(animateCount);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(statsSection);
  }

  // apply saved language (or default fr)
  const saved = localStorage.getItem('site_lang') || 'fr';
  if(langSelect){
    langSelect.addEventListener('change', ()=> setLanguage(langSelect.value));
    langSelect.value = saved;
  }
  setLanguage(saved);
});
