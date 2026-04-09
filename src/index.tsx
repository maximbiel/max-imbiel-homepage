import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use('*', cors())

app.get('/', (c) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Max Imbiel - Global CISO & Cyber Security Expert</title>
  <meta name="description" content="Max Imbiel - Global CISO, Cyber Security Expert, Keynote Speaker. Named one of Germany's Top CISOs by CSO Online.">
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: { extend: { fontFamily: { sans: ['Inter', 'sans-serif'] } } }
    }
  </script>
  <style>
    html { scroll-behavior: smooth; }
    .gradient-text { background: linear-gradient(135deg, #f97316, #ea580c); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .card-hover { transition: all 0.3s ease; }
    .card-hover:hover { transform: translateY(-4px); }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen">
  <nav class="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="/" class="text-xl font-bold tracking-tight">Max<span class="gradient-text">Imbiel</span></a>
      <div class="hidden md:flex items-center gap-8">
        <a href="/" class="text-sm font-medium text-orange-500">Home</a>
        <a href="/#about" class="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">About</a>
        <a href="/#speaking" class="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Speaking</a>
        <a href="/impressum" class="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Impressum</a>
        <a href="/privacy" class="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Privacy</a>
      </div>
      <button id="theme-toggle" class="p-2 rounded-lg hover:bg-slate-200 transition-colors" aria-label="Toggle dark mode">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
      </button>
    </div>
  </nav>

  <section class="pt-32 pb-20 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-6">
            <span class="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            Available for Keynotes
          </div>
          <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Shaping the Future of <span class="gradient-text">Cyber Security</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
            Global CISO, keynote speaker, and trusted advisor in Information & Cyber Security. 
            Named one of Germany's Top CISOs by CSO Online.
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="#speaking" class="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-orange-500/25">View Speaking Topics</a>
            <a href="https://calendly.com" target="_blank" class="px-6 py-3 border-2 border-slate-300 hover:border-orange-500 font-semibold rounded-lg transition-colors">Book a Call</a>
          </div>
          <div class="mt-12 flex items-center gap-8">
            <div><div class="text-3xl font-bold gradient-text">18+</div><div class="text-sm text-slate-500">Years Experience</div></div>
            <div class="w-px h-12 bg-slate-200"></div>
            <div><div class="text-3xl font-bold gradient-text">15+</div><div class="text-sm text-slate-500">Conferences</div></div>
            <div class="w-px h-12 bg-slate-200"></div>
            <div><div class="text-3xl font-bold gradient-text">DE</div><div class="text-sm text-slate-500">Top CISO</div></div>
          </div>
        </div>
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl blur-2xl opacity-20"></div>
          <div class="relative bg-white rounded-2xl p-8 shadow-2xl">
            <div class="flex items-center gap-4 mb-6">
              <div class="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">MI</div>
              <div><h3 class="font-bold text-lg">Max Imbiel</h3><p class="text-slate-600">Global CISO</p></div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3"><div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div><span class="text-sm">Cloudflare & Bitpanda</span></div>
              <div class="flex items-center gap-3"><div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div><span class="text-sm">Munich, Germany</span></div>
              <div class="flex items-center gap-3"><div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><span class="text-sm">German & English</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="about" class="py-20 bg-white">
    <div class="max-w-6xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
        <div class="w-20 h-1 bg-orange-500 mx-auto"></div>
      </div>
      <div class="grid md:grid-cols-2 gap-12">
        <div>
          <p class="text-lg leading-relaxed mb-6 text-slate-600">I'm Max, a seasoned Global CISO and Cyber Security expert with over 18 years of experience in the IT industry. Currently serving as Global CISO at Bitpanda and with a background at Cloudflare, I specialize in Information & Cyber Security consulting, training, and education.</p>
          <p class="text-lg leading-relaxed mb-6 text-slate-600">CSO Online magazine named me one of Germany's Top CISOs. My mission through <a href="https://ahead-security.de" target="_blank" class="text-orange-500 hover:underline">ahead Security</a> is to provide fully transparent, tailored, and customized security solutions that create real impact.</p>
          <p class="text-lg leading-relaxed text-slate-600">I'm a bundle of energy and happiness in the security field. Not much gives me more pleasure than sharing my experiences and teaching others, guaranteeing an "AHA" moment in every session.</p>
        </div>
        <div class="space-y-6">
          <h3 class="text-xl font-bold">Areas of Expertise</h3>
          <div class="grid grid-cols-2 gap-4">
            ${['Information Security', 'Cyber Security', 'Risk Management', 'Security Training', 'Compliance', 'Incident Response'].map(skill => `<div class="p-4 rounded-lg bg-slate-100 card-hover"><span class="font-medium text-sm">${skill}</span></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="speaking" class="py-20 bg-slate-50">
    <div class="max-w-6xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Speaking & Keynotes</h2>
        <div class="w-20 h-1 bg-orange-500 mx-auto mb-4"></div>
        <p class="max-w-2xl mx-auto text-slate-600">I am available for conference keynotes, panel discussions, and speaking engagements in the realms of Security, Resilience, AI, and Sovereignty.</p>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        ${[
          { title: 'Security', icon: '🛡️', desc: 'Information & Cyber Security strategies for modern organizations' },
          { title: 'Resilience', icon: '💪', desc: 'Building resilient security architectures and teams' },
          { title: 'AI', icon: '🤖', desc: 'Leveraging and securing AI in the enterprise' },
          { title: 'Sovereignty', icon: '🏛️', desc: 'Digital sovereignty and data protection' }
        ].map(topic => `
          <div class="p-6 rounded-xl bg-white card-hover text-center shadow-sm">
            <div class="text-4xl mb-4">${topic.icon}</div>
            <h3 class="font-bold text-lg mb-2">${topic.title}</h3>
            <p class="text-sm text-slate-600">${topic.desc}</p>
          </div>
        `).join('')}
      </div>
      <h3 class="text-2xl font-bold mb-8 text-center">Conference Experience</h3>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${[
          { name: 'TEISS London', year: '2023', topic: 'Winning Hearts & Minds: Communicating Risk', location: 'London, UK' },
          { name: 'Digital Banking Summit', year: '2023', topic: 'Digital Security in Banking', location: 'Luxembourg' },
          { name: 'KuppingerCole CSLS', year: '2021', topic: 'Cyber Security Leadership', location: 'Berlin, Germany' },
          { name: 'Rethink IT-Security', year: 'Various', topic: 'IT Security Perspectives', location: 'Berlin, Germany' },
          { name: 'DACHSec Conference', year: 'Various', topic: 'DACH Region Security', location: 'DACH Region' },
          { name: 'mysecurityevent', year: 'Various', topic: 'Security Events', location: 'Munich, Germany' }
        ].map(eng => `
          <div class="p-6 rounded-xl bg-white card-hover shadow-sm">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-bold">${eng.name}</h4>
              <span class="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">${eng.year}</span>
            </div>
            <p class="text-sm text-slate-600 mb-2">${eng.topic}</p>
            <p class="text-xs text-slate-500">${eng.location}</p>
          </div>
        `).join('')}
      </div>
      <div class="mt-12 text-center">
        <a href="https://calendly.com" target="_blank" class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-orange-500/25">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          Book for Your Event
        </a>
      </div>
    </div>
  </section>

  <footer class="bg-white border-t border-slate-200 py-12">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="text-center md:text-left">
          <div class="font-bold text-lg mb-2">Max<span class="gradient-text">Imbiel</span></div>
          <p class="text-sm text-slate-600">Global CISO & Cyber Security Expert</p>
        </div>
        <div class="flex gap-6">
          <a href="https://linkedin.com/in/maximbiel" target="_blank" class="text-slate-600 hover:text-orange-500 transition-colors"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
          <a href="https://twitter.com/SecurityAhead" target="_blank" class="text-slate-600 hover:text-orange-500 transition-colors"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        </div>
      </div>
      <div class="mt-8 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
        <p>&copy; ${new Date().getFullYear()} Max Imbiel. All rights reserved.</p>
      </div>
    </div>
  </footer>

  <script>
    const toggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      html.classList.add('dark');
      html.classList.remove('bg-slate-50', 'text-slate-900');
      html.classList.add('bg-slate-900', 'text-slate-100');
      html.querySelectorAll('.bg-white').forEach(el => { el.classList.remove('bg-white'); el.classList.add('bg-slate-800'); });
      html.querySelectorAll('.bg-slate-50').forEach(el => { el.classList.remove('bg-slate-50'); el.classList.add('dark'); });
      html.querySelectorAll('.bg-slate-100').forEach(el => { el.classList.remove('bg-slate-100'); el.classList.add('bg-slate-700'); });
      html.querySelectorAll('.bg-orange-100').forEach(el => { el.classList.remove('bg-orange-100'); el.classList.add('bg-orange-900/30'); });
      html.querySelectorAll('.text-orange-600').forEach(el => { el.classList.remove('text-orange-600'); el.classList.add('text-orange-400'); });
      html.querySelectorAll('.text-slate-600, .text-slate-500').forEach(el => { el.classList.add('text-slate-400'); });
      html.querySelectorAll('.text-slate-900').forEach(el => { el.classList.remove('text-slate-900'); el.classList.add('text-slate-100'); });
      html.querySelectorAll('.border-slate-200').forEach(el => { el.classList.remove('border-slate-200'); el.classList.add('border-slate-800'); });
      html.querySelector('nav').classList.remove('bg-white/80', 'border-slate-200');
      html.querySelector('nav').classList.add('bg-slate-900/80', 'border-slate-800');
      html.querySelector('footer').classList.remove('bg-white', 'border-slate-200');
      html.querySelector('footer').classList.add('bg-slate-900', 'border-slate-800');
    }

    toggle.addEventListener('click', () => {
      localStorage.setItem('theme', html.classList.contains('dark') ? 'light' : 'dark');
      location.reload();
    });
  </script>
</body>
</html>`
  return c.html(html)
})

app.get('/impressum', (c) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Impressum - Max Imbiel</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>body { font-family: 'Inter', sans-serif; }</style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen">
  <nav class="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="/" class="text-xl font-bold tracking-tight">Max<span style="background: linear-gradient(135deg, #f97316, #ea580c); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Imbiel</span></a>
      <div class="hidden md:flex items-center gap-8">
        <a href="/" class="text-sm font-medium text-slate-600 hover:text-orange-500">Home</a>
        <a href="/#about" class="text-sm font-medium text-slate-600 hover:text-orange-500">About</a>
        <a href="/#speaking" class="text-sm font-medium text-slate-600 hover:text-orange-500">Speaking</a>
        <a href="/impressum" class="text-sm font-medium text-orange-500">Impressum</a>
        <a href="/privacy" class="text-sm font-medium text-slate-600 hover:text-orange-500">Privacy</a>
      </div>
    </div>
  </nav>
  <section class="pt-32 pb-20 px-6">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl md:text-4xl font-bold mb-8">Impressum</h1>
      <div class="prose max-w-none">
        <h2>Angaben gemäß § 5 TMG</h2>
        <p>Max Imbiel<br>ahead Security<br>Munich, Germany<br>Germany</p>
        <h2>Kontakt</h2>
        <p>E-Mail: max [at] ahead-security.de<br>Website: <a href="https://ahead-security.de" class="text-orange-500">https://ahead-security.de</a></p>
        <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
        <p>Max Imbiel<br>Munich, Germany</p>
        <h2>Haftungsausschluss</h2>
        <h3>Haftung für Inhalte</h3>
        <p>Die Inhalte dieser Seite wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann ich jedoch keine Gewähr übernehmen.</p>
        <h3>Haftung für Links</h3>
        <p>Mein Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte ich keinen Einfluss habe.</p>
        <h2>Urheberrecht</h2>
        <p>Die durch mich erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.</p>
      </div>
    </div>
  </section>
</body>
</html>`
  return c.html(html)
})

app.get('/privacy', (c) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Data Protection - Max Imbiel</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>body { font-family: 'Inter', sans-serif; }</style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen">
  <nav class="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="/" class="text-xl font-bold tracking-tight">Max<span style="background: linear-gradient(135deg, #f97316, #ea580c); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Imbiel</span></a>
      <div class="hidden md:flex items-center gap-8">
        <a href="/" class="text-sm font-medium text-slate-600 hover:text-orange-500">Home</a>
        <a href="/#about" class="text-sm font-medium text-slate-600 hover:text-orange-500">About</a>
        <a href="/#speaking" class="text-sm font-medium text-slate-600 hover:text-orange-500">Speaking</a>
        <a href="/impressum" class="text-sm font-medium text-slate-600 hover:text-orange-500">Impressum</a>
        <a href="/privacy" class="text-sm font-medium text-orange-500">Privacy</a>
      </div>
    </div>
  </nav>
  <section class="pt-32 pb-20 px-6">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl md:text-4xl font-bold mb-8">Data Protection (Privacy Policy)</h1>
      <div class="prose max-w-none">
        <h2>1. Introduction</h2>
        <p>I take the protection of your personal data very seriously. This privacy policy explains what personal information I collect through this website, how I use it, and your rights regarding that information.</p>
        <h2>2. Data Controller</h2>
        <p>Max Imbiel<br>ahead Security<br>Munich, Germany<br>E-Mail: max [at] ahead-security.de</p>
        <h2>3. Information I Collect</h2>
        <p><strong>Contact:</strong> When you contact me, I collect information to respond to your inquiry.</p>
        <p><strong>Cookies:</strong> This website uses minimal cookies necessary for basic functionality.</p>
        <h2>4. Your Rights</h2>
        <p>Under GDPR, you have the right to access, correct, request deletion, object to processing, and withdraw consent at any time.</p>
        <h2>5. External Links</h2>
        <p>This website may contain links to external sites (LinkedIn, Twitter, Calendly). I am not responsible for their privacy practices.</p>
        <h2>6. Contact</h2>
        <p>For any data protection questions: E-Mail: max [at] ahead-security.de</p>
        <p class="text-sm mt-8">Last updated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
    </div>
  </section>
</body>
</html>`
  return c.html(html)
})

export default app
