// ======= EDIT YOUR DETAILS HERE =======
window.SITE = {
  brand: "VISHANAN",              // navbar logo
  name: "VISHANAN",               // hero + about heading
  eyebrow: "WEB DEVELOPMENT — MOTION DESIGN",
  roles: ["WEB DEVELOPER", "MOTION DESIGNER"],
  tagline: "Building websites & motion visuals that make brands stand out.",
  heroImage: "assets/hero.jpg",
  // Glowing visor/glasses overlay on the hero photo. Values are % of the hero image box.
  // Adjust left/top/width/height to sit on the eyes of YOUR photo. Set visor: null to disable.
  visor: null, // photo already has the glowing visor baked in
  aboutImage: "assets/about.jpg",
  navCta: { label: "LET'S TALK", href: "#contact" },
  navCv: { label: "VIEW CV", href: "assets/cv.pdf" },   // opens the CV PDF in a new tab
  hero: {
    primary: { label: "EXPLORE MY WORK", href: "#projects" },
    secondary: { label: "GET IN TOUCH", href: "#contact" }
  },
  certificates: {
    button: "CERTIFICATES",
    eyebrow: "VERIFIED & CERTIFIED",
    title: "CERTIFICATES.",
    items: [
      // ---- ICT / Web (replace with your real qualifications) ----
      { title: "(Introduction to Advocacy)", issuer: "UNICEF", year: "2024", image: "ict.jpg", link: "ict.jpg" },
      { title: "", issuer: "", year: "2025", image: "ict1.jpg", link: "ict1.jpg" },
      { title: "", issuer: "", year: "2026", image: "ict2.jpg", link: "ict2.jpg" },
      // ---- Video / Motion ----
      { title: "", issuer: "", year: "2026", image: "ict3.jpg", link: "ict3.jpg" },
      { title: "", issuer: "", year: "2026", image: "ict4.jpg", link: "ict4.jpg" },
      { title: "", issuer: "", year: "2026", image: "ict5.jpg", link: "ict5.jpg" },
      { title: "", issuer: "", year: "2026", image: "ict6.jpg", link: "ict6.jpg" },
      { title: "", issuer: "", year: "2026", image: "ict7.jpg", link: "ict7.jpg" },
      { title: "", issuer: "", year: "2026", image: "ict8.jpg", link: "ict8.jpg" }
    ]
  },
  stats: [
    { value: 147, suffix: "+", label: "SATISFIED CLIENTS" },
    { value: 96,  suffix: "%", label: "PREMIUM EDITS" },
    { value: 92,  suffix: "K+", label: "VIEWS ON CLIENT WORK" }
  ],
  projects: {
    eyebrow: "FEATURED WORK",
    title: "PROJECTS.",
    driveLabel: "Review my github-works",
    driveLink: "https://github.com/ChandrakumarVishanan86",
    items: [
      // ---- Web projects (put your live site / GitHub link in "link") ----
      { title: "Stop-cyberbullying-awareness", tag: "Web Dev", link: "https://github.com/ChandrakumarVishanan86/stop-cyberbullying-awareness", image: "p1.jpg", colors: ["#0b1020", "#22d3ee"] },
      { title: "Inventory-POS-System", tag: "System", link: "https://github.com/ChandrakumarVishanan86/Inventory-POS-System", image: "p2.jpg", colors: ["#101826", "#38bdf8"] },
      { title: "Smart--Attendance--AI", tag: "Web App", link: "https://github.com/ChandrakumarVishanan86/Smart--Attendance--AI", image: "p3.jpg", colors: ["#111827", "#10b981"] },
      // ---- Video / Motion projects ----
      { title: "Jobs-portal", tag: "System", link: "https://github.com/ChandrakumarVishanan86/Jobs-portal", image: "p4.jpg", colors: ["#f6e7c1", "#e8a93b"], light: true },
      { title: "Data-Analytics-Dashboard", tag: "System", link: "https://github.com/ChandrakumarVishanan86/-Data-Analytics-Dashboard", image: "p5.jpg", colors: ["#0f6b6b", "#3fe0c5"] },
      { title: "Real-garage-management-system", tag: "System", link: "https://github.com/ChandrakumarVishanan86/Real-garage-management-system", image: "p6.jpg", colors: ["#1c2230", "#4b6bff"] },
      { title: "Restaurant-management-system", tag: "System", link: "https://github.com/ChandrakumarVishanan86/restaurant-management-system", image: "p7.jpg", colors: ["#2a0f5e", "#a63cff"] },
      { title: "digital_oil_lamp", tag: "System", link: "https://github.com/ChandrakumarVishanan86/digital_oil_lamp", image: "p8.jpg", colors: ["#14143a", "#5a4bd6"] },
      { title: "Hospital-Management-System", tag: "System", link: "https://github.com/ChandrakumarVishanan86/New-Hospital-Management-System", image: "p9.jpg", colors: ["#0d4d1c", "#46e06a"] },
      { title: "campus-connect-system", tag: "System", link: "https://github.com/ChandrakumarVishanan86/campus-connect-system", image: "p10.jpg", colors: ["#c46a2a", "#f1c15a"] },
      { title: "Study_hall_system", tag: "System", link: "https://github.com/ChandrakumarVishanan86/study_hall_system", image: "p11.jpg", colors: ["#1b2b3a", "#6aa0c8"] }
    ]
  },
  about: {
    eyebrow: "THE STORY BEHIND THE WORK",
    title: "ABOUT",
    text: "I am a web developer and motion designer with a background in ICT. I build fast, responsive websites and pair them with high-converting video — reels, promos and kinetic typography. Clean code, sharp pacing, bold type and sound design turn every page and every frame into an unforgettable experience.",
    chipsTitle: "WHAT I DO BEST",
    chips: ["Responsive Websites", "Landing Pages", "UI Design", "Short-Form Reels", "Ads & Promos", "YouTube Edits", "Kinetic Typography", "Motion Graphics", "Sound Design"],
    caption: "VISHANAN"
  },
  services: {
    eyebrow: "WHAT I OFFER",
    title: "SERVICES & PRICING.",
    priceLabel: "FROM — TO",
    items: [
      { icon: "</>", title: "Portfolio / Landing Page Website", note: "New", price: "₹500,00 – ₹5,000" },
      { icon: "⧉", title: "Website + Promo Video Combo", note: "Best value", price: "₹1500,0 – ₹30,000" },
      { icon: "▶️", title: "Reels / Shorts Editing", note: "Most popular", price: "₹500,0 – ₹5,000" },
      { icon: "◐", title: "Motion Graphics Videos", price: "₹1,000 – ₹15,000" },
      { icon: "☺", title: "Talking-Head Videos", price: "₹3,000 – ₹8,000" },
      { icon: "◇", title: "Kinetic Typography", price: "₹2,000 – ₹6,000" },
      { icon: "✦", title: "3D Lyrical Animation", price: "₹8,000 – ₹25,000" },
      { icon: "✦", title: "Photo  shoot", price: "₹10,000 – ₹25,000" },
      { icon: "#", title: "CV - Making", price: "₹500,0 – ₹3,000" }
    ]
  },
  skills: {
    eyebrow: "WHAT I'M GOOD AT",
    title: "TECHNICAL SKILLS.",
    items: [
      // ---- ICT / Web (set the level honestly) ----
      { name: "HTML5 & CSS3", sub: "Frontend", level: "Advanced" },
      { name: "JavaScript", sub: "Interactivity", level: "Intermediate" },
      { name: "Responsive Design", sub: "Mobile-first", level: "Advanced" },
      { name: "Git & GitHub", sub: "Version Control", level: "Intermediate" },
      // ---- Video / Motion ----
      { name: "Speed Ramps", sub: "Dynamic Cuts", level: "Advanced" },
      { name: "AI Video Creation", sub: "Generative AI", level: "Advanced" },
      { name: "Kinetic Typography", sub: "Motion Text", level: "Advanced" },
      { name: "Foley & Sound Design", sub: "Audio", level: "Advanced" },
      { name: "Talking-Head Animation", sub: "Viral Style", level: "Master" },
      { name: "3D Lyrical Animation", sub: "Motion Style", level: "Advanced" }
    ]
  },
  tools: {
    eyebrow: "SOFTWARE & TOOLS",
    title: "MY ARSENAL.",
    items: [
      { sym: "VS", name: "VS Code", sub: "Editor", color: "#3ea6f0" },
      { sym: "JS", name: "JavaScript", sub: "Language", color: "#f7df1e" },
      { sym: "Git", name: "GitHub", sub: "Version Control", color: "#ffffff" },
      { sym: "F", name: "Figma", sub: "Design", color: "#f24e1e" },
      { sym: "Fr", name: "Framer", sub: "Web", color: "#ffffff" },
      { sym: "Ai", name: "Adobe Illustrator", sub: "Vector", color: "#ff9a00" },
      { sym: "Ps", name: "Adobe Photoshop", sub: "Imaging", color: "#31a8ff" },
      { sym: "Ae", name: "After Effects", sub: "Motion", color: "#9999ff" },
      { sym: "Pr", name: "Premiere Pro", sub: "Editing", color: "#ea77ff" },
      {sym:"Lr",name:"Larvel",sub:"Project",color:"#2177"},
       { sym: "Pr", name: "Premiere Pro", sub: "Editing", color: "#ea73ff" },
    ]
  },
  contact: {
    eyebrow: "GET IN TOUCH",
    title: "CONTACT.",
    whatsappLabel: "WHATSAPP",
    whatsapp: "+94 75-643-7515",
    whatsappLink: "https://wa.me/94756437515?s=p",
    email: "chandrakumarvishanan0@gmail.com",       // form opens the visitor's mail app addressed to this
    namePlaceholder: "Your Name",
    emailPlaceholder: "your.email@example.com",
    messagePlaceholder: "Let's build a website or something cinematic together...",
    button: "Send Message"
  },
  nav: [["PROJECTS", "#projects"], ["CERTIFICATES", "#certs"], ["ABOUT", "#about"], ["SERVICES", "#services"], ["SKILLS", "#skills"], ["CONTACT", "#contact"]]
};
