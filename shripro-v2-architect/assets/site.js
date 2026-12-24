/* SHRIPRO dynamic CMS & storefront script */
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const FB = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80";

  const THEMES = {
    midnight: { label: "Midnight Navy (High Contrast)", mode: "dark", bg: "#0b1324", bg2: "#111c33", panel: "#16233d", ink: "#f8fafc", muted: "#cbd5e1", accent: "#3b82f6", accentInk: "#ffffff" },
    daylight: { label: "Clean Daylight (White & Blue)", mode: "light", bg: "#f8fafc", bg2: "#f1f5f9", panel: "#ffffff", ink: "#0f172a", muted: "#475569", accent: "#1d4ed8", accentInk: "#ffffff" },
    amber: { label: "Industrial Dark & Amber", mode: "dark", bg: "#111318", bg2: "#181c24", panel: "#1f242f", ink: "#f8fafc", muted: "#d1d5db", accent: "#f59e0b", accentInk: "#111318" },
    emerald: { label: "Emerald Builder (Crisp Light)", mode: "light", bg: "#f4f7f5", bg2: "#eaf1ec", panel: "#ffffff", ink: "#0f2419", muted: "#3b5748", accent: "#059669", accentInk: "#ffffff" },
    sandstone: { label: "Warm Sandstone & Terracotta", mode: "light", bg: "#faf8f5", bg2: "#f1ede6", panel: "#ffffff", ink: "#1c1917", muted: "#57534e", accent: "#c2410c", accentInk: "#ffffff" }
  };

  const FONTS = ["Plus Jakarta Sans", "Inter", "Manrope", "Poppins", "Outfit", "Space Grotesk", "DM Sans", "Montserrat", "Roboto", "Open Sans", "Playfair Display"];

  const DEFAULTS = {
    config: {
      siteName: "SHRIPRO TRADERS",
      siteAccent: "PRO",
      tagline: "Building Trust. Supplying Quality. Shaping Tomorrow.",
      metaTitle: "",
      metaDesc: "",
      logo: "",
      logoMode: "both",
      logoHeight: 38,
      favicon: "",
      phone: "",
      whatsapp: "",
      email: "",
      address: "",
      hours: "",
      showWhatsappFloat: true,
      copyright: "",
      social: { instagram: "", facebook: "", linkedin: "", youtube: "", maps: "" }
    },
    theme: {
      preset: "architect-light",
      mode: "light",
      bg: "#f6f7f9",
      bg2: "#eef1f6",
      panel: "#ffffff",
      ink: "#071a3e",
      muted: "#475569",
      accent: "#f9690e",
      accentInk: "#ffffff",
      headingFont: "Plus Jakarta Sans",
      bodyFont: "Inter",
      fontSize: 16,
      radius: 14
    },
    sections: {
      nav: { home: "Home", products: "Products", why: "Why SHRIPRO", contact: "Contact", ctaText: "Get a quote", showHome: true, showProducts: true, showWhy: true, showContact: true },
      hero: {
        eyebrow: "SHRIPRO TRADERS / Building materials / India",
        title: "Every great structure",
        highlight: "starts with the right material.",
        sub: "Your trusted partner for quality building materials. Dependable supply for the structures shaping tomorrow.",
        btnPrimary: "Explore our products",
        btnSecondary: "Get a quote",
        bgImg: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=75",
        stampTop: "01—08",
        stampText: "BUILT ON\nTHE RIGHT\nFOUNDATION",
        showStamp: true,
        show3d: true,
        metaLeft: "Building trust. Supplying quality. Shaping tomorrow.",
        metaRight: "IND / EST. FOR THE NEXT BUILD"
      },
      story3d: {
        enabled: true,
        eyebrow: "THE SHRIPRO SUPPLY JOURNEY / 01",
        title: "From the ground up.",
        highlight: "Built to last.",
        sub: "From cement and steel to bricks and finishing materials, we help builders bring every project from foundation to finish.",
        panel1Small: "02 / MATERIALS ON SITE",
        panel1Title: "THE RIGHT MATERIALS.\nTHE STRONGEST STRUCTURE.",
        panel2Small: "03 / BUILDING THE FUTURE",
        panel2Title: "FROM FOUNDATION.\nTO SKYLINE."
      },
      marquee: {
        enabled: true,
        items: ["Cement", "TMT steel", "Bricks & blocks", "Sand & aggregates", "Construction chemicals", "Plumbing materials"]
      },
      homeProducts: {
        enabled: true,
        eyebrow: "02 / Product range & brands",
        title: "Materials built to",
        highlight: "carry weight.",
        sub: "Click any product to explore all available brands, grades & sub-products."
      },
      about: {
        enabled: true,
        eyebrow: "01 / About SHRIPRO",
        title: "More than a supplier.",
        highlight: "Your building partner.",
        body: "SHRIPRO TRADERS is dedicated to supplying quality building materials that support construction projects of every scale. We focus on product quality, dependable supply, professional service and long-term business relationships.",
        btnText: "Talk to our team",
        img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=75",
        caption: "Reliable materials. Stronger foundations."
      },
      productsPage: {
        eyebrow: "02 / Product range & brands",
        title: "Materials built to",
        highlight: "carry weight.",
        sub: "Select any product category to browse all available brands, grades & sub-products."
      },
      whyPage: {
        whyEyebrow: "03 / The SHRIPRO standard",
        whyTitle: "The foundation of every",
        whyHighlight: "successful project.",
        procEyebrow: "04 / How we work",
        procTitle: "From requirement",
        procHighlight: "to delivery."
      },
      galleryPage: {
        enabled: true,
        eyebrow: "05 / Applications",
        title: "Materials for every",
        highlight: "scale of build.",
        note: "Application categories shown for illustration. No client projects or completed works are claimed."
      },
      cta: {
        enabled: true,
        eyebrow: "06 / Start a conversation",
        title: "Let's build something",
        highlight: "great together.",
        sub: "Looking for reliable building material supplies? Tell us about your project and let's discuss your requirements.",
        btnPrimary: "Request a quote",
        btnSecondary: "Contact our team",
        btnWhatsapp: "WhatsApp us",
        bgImg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=75"
      },
      contactPage: {
        eyebrow: "07 / Contact",
        title: "Tell us what",
        highlight: "you need.",
        sub: "Share your material requirements, preferred brand, quantity and delivery location. Our team can follow up with the next steps.",
        formTitle: "Send an enquiry",
        formSub: "Fields marked * are required. Select a product and preferred brand/sub-product for faster pricing."
      },
      footer: {
        intro: "Building Trust. Supplying Quality. Shaping Tomorrow. Quality building materials and dependable supply for projects of every scale.",
        col1Title: "Products",
        col2Title: "Company",
        col3Title: "Connect",
        taglineRight: "BUILDING TRUST. SUPPLYING QUALITY."
      }
    },
    products: [
      {
        name: "Cement",
        desc: "Consistent-grade cement across top national & regional brands for foundations, slabs and finishing.",
        img: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "UltraTech Cement", spec: "OPC 53 / PPC · 50 kg bag", price: "", desc: "India's leading cement for heavy RCC slabs, columns and high-strength structural work.", img: "" },
          { name: "Ambuja Cement", spec: "PPC / Kawach · 50 kg bag", price: "", desc: "High-durability cement ideal for damp-resistant foundations and smooth plastering.", img: "" },
          { name: "ACC Cement", spec: "Gold / Suraksha · 50 kg bag", price: "", desc: "Trusted performance for residential & commercial masonry and concrete mixes.", img: "" },
          { name: "Shree Cement", spec: "Roofon / Bangur · 50 kg bag", price: "", desc: "Consistent setting time and strength for general construction and slab casting.", img: "" }
        ]
      },
      {
        name: "TMT Steel Bars",
        desc: "High-strength reinforcement steel bars for earthquake resistance, stability and durability.",
        img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "TATA Tiscon", spec: "Fe-550D · 8mm to 32mm", price: "", desc: "Superior bendability and seismic strength for residential and commercial RCC structures.", img: "" },
          { name: "JSW Neosteel", spec: "Fe-550D · Pure Virgin Steel", price: "", desc: "Consistent rib pattern and high weldability for heavy infrastructure and multi-storey builds.", img: "" },
          { name: "SAIL SeQR", spec: "Fe-500D / Fe-550D", price: "", desc: "Public-sector grade structural reliability for bridges, buildings and industrial sites.", img: "" },
          { name: "Jindal Panther", spec: "Fe-550D · High Ductility", price: "", desc: "High fatigue resistance and uniform metallurgical properties across all diameters.", img: "" }
        ]
      },
      {
        name: "Bricks & Blocks",
        desc: "Reliable masonry materials for load-bearing walls, partitions and thermal insulation.",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "AAC Lightweight Blocks", spec: "600x200x100/150/200 mm", price: "", desc: "Lightweight, fire-resistant and thermally insulating blocks for faster wall construction.", img: "" },
          { name: "First-Class Red Clay Bricks", spec: "Standard Kiln Fired", price: "", desc: "Classic high-compressive-strength clay bricks with low water absorption.", img: "" },
          { name: "Fly Ash Bricks", spec: "Uniform Machine Pressed", price: "", desc: "Eco-friendly uniform bricks that reduce plaster thickness and mortar usage.", img: "" }
        ]
      },
      {
        name: "Sand",
        desc: "Washed construction sand for masonry, smooth plastering and high-strength concrete work.",
        img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "Natural River Sand", spec: "Screened · Fine & Coarse", price: "", desc: "Clean river sand ideal for smooth interior/exterior plastering and brickwork.", img: "" },
          { name: "M-Sand (Manufactured Sand)", spec: "Double Washed · Zone II", price: "", desc: "Cubical crushed-granite sand engineered for dense, high-strength RCC concrete.", img: "" }
        ]
      },
      {
        name: "Aggregates",
        desc: "Graded crushed stone aggregates for concrete mixes, roads and sub-base applications.",
        img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "20mm Crushed Aggregate", spec: "Hard Black Trap Stone", price: "", desc: "Standard coarse aggregate for columns, beams, footings and slab concrete.", img: "" },
          { name: "10mm Grit / Chips", spec: "Fine Graded Aggregate", price: "", desc: "Ideal for precast work, paver blocks, flooring screeds and tight reinforcement.", img: "" },
          { name: "GSB / Stone Dust", spec: "Base & Backfill", price: "", desc: "Compaction-ready sub-base material for roads, driveways and plinth filling.", img: "" }
        ]
      },
      {
        name: "Construction Chemicals",
        desc: "Waterproofing compounds, concrete admixtures, tile adhesives and bonding solutions.",
        img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "Dr. Fixit Waterproofing", spec: "LW+ / Pidiproof / Roofseal", price: "", desc: "Integral waterproofing and terrace/bathroom leakage protection systems.", img: "" },
          { name: "Fosroc Admixtures", spec: "Conplast / Brushbond", price: "", desc: "Industrial-grade plasticizers, grouts and protective coatings.", img: "" },
          { name: "Sika Bonding & Sealants", spec: "SikaLatex / Tile Adhesives", price: "", desc: "High-strength repair mortars, bonding agents and elastomeric sealants.", img: "" }
        ]
      },
      {
        name: "Plumbing Materials",
        desc: "CPVC, uPVC, SWR pipes, fittings and essential sanitary & plumbing supplies.",
        img: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "Astral Pipes & Fittings", spec: "CPVC Pro / uPVC / Silencio", price: "", desc: "Lead-free hot & cold water distribution pipes and low-noise drainage systems.", img: "" },
          { name: "Supreme Plumbing", spec: "AquaGold / SWR / HDPE", price: "", desc: "Leak-proof piping solutions for residential towers and commercial complexes.", img: "" },
          { name: "Ashirvad Pipes", spec: "FlowGuard Plus CPVC", price: "", desc: "High temperature & pressure resistant plumbing lines and brass fittings.", img: "" }
        ]
      },
      {
        name: "Other Building Materials",
        desc: "Binding wire, cover blocks, shuttering plywood & site essentials tailored to your order.",
        img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
        more: [],
        visible: true,
        subs: [
          { name: "GI Binding Wire & Nails", spec: "18–20 Gauge", price: "", desc: "Annealed soft binding wire and framing nails for rebar tying and formwork.", img: "" },
          { name: "Shuttering Plywood", spec: "12mm / 18mm Film Faced", price: "", desc: "High-reuse waterproof shuttering ply for smooth concrete finish.", img: "" }
        ]
      }
    ],
    why: [
      { num: "01", title: "Quality-assured materials", desc: "Materials selected with product quality and consistency in mind." },
      { num: "02", title: "Reliable supply", desc: "Dependable supply coordination to help keep your site moving." },
      { num: "03", title: "Competitive pricing", desc: "Clear, competitive quotations based on your requirement." },
      { num: "04", title: "Timely delivery", desc: "Delivery coordination around your location and project needs." },
      { num: "05", title: "Professional support", desc: "A responsive team to understand your material requirements." },
      { num: "06", title: "Long-term relationships", desc: "A business approach built around trust and lasting partnerships." }
    ],
    process: [
      { num: "01", title: "Understand your requirement", desc: "We learn about your project, material needs and delivery location." },
      { num: "02", title: "Select the right materials", desc: "We help identify suitable materials for the stated requirement." },
      { num: "03", title: "Get a competitive quote", desc: "Receive pricing based on product, quantity and delivery details." },
      { num: "04", title: "Order confirmation", desc: "Confirm the order details and agreed supply arrangements." },
      { num: "05", title: "Material delivery", desc: "Coordinate delivery to the agreed destination." }
    ],
    gallery: [
      { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", cap: "Residential construction" },
      { img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85", cap: "Commercial buildings" },
      { img: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85", cap: "Infrastructure" },
      { img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85", cap: "Industrial construction" },
      { img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85", cap: "Large-scale development" }
    ]
  };

  window.SHRIPRO_THEMES = THEMES;
  window.SHRIPRO_FONTS = FONTS;
  window.SHRIPRO_DEFAULTS = JSON.parse(JSON.stringify(DEFAULTS));

  let STATE = JSON.parse(JSON.stringify(DEFAULTS));
  let searchTerm = "";
  let activeCat = "all";

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.08 });

  function deepMerge(target, src) {
    if (!src || typeof src !== "object") return target;
    for (const k of Object.keys(src)) {
      if (src[k] === null || src[k] === undefined || src[k] === "") continue;
      if (typeof src[k] === "object" && !Array.isArray(src[k]) && typeof target[k] === "object" && !Array.isArray(target[k])) {
        deepMerge(target[k], src[k]);
      } else {
        target[k] = src[k];
      }
    }
    return target;
  }

  function mergeSectionBool(target, src) {
    if (!src || typeof src !== "object") return;
    for (const k of Object.keys(src)) {
      if (typeof src[k] === "boolean") target[k] = src[k];
      else if (typeof src[k] === "object" && src[k] !== null && !Array.isArray(src[k]) && target[k]) mergeSectionBool(target[k], src[k]);
    }
  }

  function loadFonts(hFont, bFont) {
    const preloaded = new Set(["Plus Jakarta Sans", "Inter", "DM Mono"]);
    const fams = Array.from(new Set([hFont, bFont, "DM Mono"].filter(Boolean)));
    // Skip redundant font request when only preloaded fonts from <head> are used
    if (fams.every(f => preloaded.has(f))) return;
    const q = fams.map(f => "family=" + encodeURIComponent(f).replace(/%20/g, "+") + ":wght@400;500;600;700;800").join("&");
    let link = $("dynFonts");
    if (!link) {
      link = document.createElement("link");
      link.id = "dynFonts";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    const nextHref = "https://fonts.googleapis.com/css2?" + q + "&display=swap";
    if (link.href !== nextHref) link.href = nextHref;
  }

  function applyTheme() {
    const th = STATE.theme;
    const root = document.documentElement;
    root.setAttribute("data-mode", th.mode === "light" ? "light" : "dark");
    const setVar = (k, v) => { if (v) root.style.setProperty(k, v); };
    setVar("--bg", th.bg);
    setVar("--bg2", th.bg2);
    setVar("--panel", th.panel);
    setVar("--ink", th.ink);
    setVar("--muted", th.muted);
    setVar("--accent", th.accent);
    setVar("--accent-ink", th.accentInk);
    setVar("--font-head", `"${th.headingFont}", system-ui, sans-serif`);
    setVar("--font-body", `"${th.bodyFont}", system-ui, sans-serif`);
    setVar("--fs-base", (th.fontSize || 16) + "px");
    setVar("--radius", (th.radius ?? 8) + "px");
    if (th.mode === "light") {
      setVar("--accent-soft", th.accent === "#f9690e" ? "#c84600" : th.accent);
    } else {
      setVar("--accent-soft", th.accent === "#3b82f6" ? "#93c5fd" : th.accent);
    }
    const metaTc = document.querySelector('meta[name="theme-color"]');
    if (metaTc && th.panel) metaTc.content = th.mode === "light" ? th.panel : th.bg;
    loadFonts(th.headingFont, th.bodyFont);
  }

  function renderBrandHtml() {
    const c = STATE.config;
    const name = c.siteName || "SHRIPRO TRADERS";
    const acc = c.siteAccent || "";
    let textHtml = esc(name);
    if (acc && name.includes(acc)) {
      const idx = name.indexOf(acc);
      textHtml = esc(name.slice(0, idx)) + "<em>" + esc(acc) + "</em>" + esc(name.slice(idx + acc.length));
    }
    const h = c.logoHeight || 38;
    const imgHtml = c.logo ? `<img class="brand-logo" src="${esc(c.logo)}" alt="${esc(name)}" style="height:${h}px">` : "";
    const mode = c.logoMode || "both";
    if (mode === "logo" && imgHtml) return imgHtml;
    if (mode === "text" || !imgHtml) return `<span>${textHtml}</span>`;
    return `${imgHtml}<span>${textHtml}</span>`;
  }

  function applyBrandingAndMeta() {
    const c = STATE.config;
    const html = renderBrandHtml();
    document.querySelectorAll("[data-brand]").forEach(el => {
      el.innerHTML = html;
      el.setAttribute("aria-label", c.siteName || "Home");
    });
    if (c.favicon) {
      let ico = document.querySelector('link[rel="icon"]');
      if (!ico) { ico = document.createElement("link"); ico.rel = "icon"; document.head.appendChild(ico); }
      ico.href = c.favicon;
    }
    if (c.metaTitle) document.title = c.metaTitle;
    if (c.metaDesc) {
      const md = document.querySelector('meta[name="description"]');
      if (md) md.content = c.metaDesc;
    }
    const cn = $("companyNameText");
    if (cn) cn.textContent = c.siteName || "SHRIPRO TRADERS";
  }

  const setText = (id, val) => { const el = $(id); if (el && val !== undefined && val !== "") el.textContent = val; };
  const setHeading = (id, title, hi) => {
    const el = $(id);
    if (!el) return;
    if (title || hi) el.innerHTML = `${esc(title || "")} <span class="muted">${esc(hi || "")}</span>`;
  };
  const setDetail = (id, v, k) => {
    const el = $(id);
    if (!el || !v) return;
    el.textContent = v;
    if (k === "phone") el.href = "tel:" + v.replace(/[^\d+]/g, "");
    if (k === "email") el.href = "mailto:" + v;
  };

  function applySectionsAndContact() {
    const c = STATE.config, s = STATE.sections;

    // Navigation
    if (s.nav) {
      const map = { home: "showHome", products: "showProducts", why: "showWhy", contact: "showContact" };
      document.querySelectorAll("[data-nav]").forEach(a => {
        const k = a.dataset.nav;
        if (s.nav[k]) a.textContent = s.nav[k];
        a.style.display = s.nav[map[k]] === false ? "none" : "";
      });
      const cta = $("navCta");
      if (cta && s.nav.ctaText) cta.innerHTML = `${esc(s.nav.ctaText)} <span class="arrow">↗</span>`;
    }

    // Hero
    if (s.hero) {
      setText("heroEyebrow", s.hero.eyebrow);
      const hh = $("heroHeading");
      if (hh) hh.innerHTML = `${esc(s.hero.title)} <span>${esc(s.hero.highlight)}</span>`;
      setText("heroSub", s.hero.sub);
      const b1 = $("heroBtn1"), b2 = $("heroBtn2");
      if (b1 && s.hero.btnPrimary) b1.innerHTML = `${esc(s.hero.btnPrimary)} <span class="arrow">↗</span>`;
      if (b2 && s.hero.btnSecondary) b2.innerHTML = `${esc(s.hero.btnSecondary)} <span class="arrow">↗</span>`;
      const hbg = $("heroBg");
      if (hbg && s.hero.bgImg) {
        hbg.style.backgroundImage = `var(--hero-scrim), linear-gradient(0deg, var(--bg) 0%, transparent 28%), url("${s.hero.bgImg}")`;
      }
      const st = $("heroStamp");
      if (st) st.style.display = s.hero.showStamp === false ? "none" : "";
      setText("heroStampTop", s.hero.stampTop);
      const hst = $("heroStampText");
      if (hst && s.hero.stampText) hst.innerHTML = esc(s.hero.stampText).replace(/\n/g, "<br>");
      setText("heroMetaLeft", s.hero.metaLeft);
      setText("heroMetaRight", s.hero.metaRight);
      const sc = $("scene");
      if (sc) sc.style.display = s.hero.show3d === false ? "none" : "";
    }

    // Story 3D
    const s3 = $("story3d");
    if (s3 && s.story3d) {
      s3.style.display = s.story3d.enabled === false ? "none" : "";
      setText("storyEyebrow", s.story3d.eyebrow);
      const sh = $("storyHeading");
      if (sh) sh.innerHTML = `${esc(s.story3d.title)} <span style="color:var(--accent)">${esc(s.story3d.highlight)}</span>`;
      setText("storySub", s.story3d.sub);
      setText("storyP1Small", s.story3d.panel1Small);
      const p1t = $("storyP1Title");
      if (p1t && s.story3d.panel1Title) p1t.innerHTML = esc(s.story3d.panel1Title).replace(/\n/g, "<br>");
      setText("storyP2Small", s.story3d.panel2Small);
      const p2t = $("storyP2Title");
      if (p2t && s.story3d.panel2Title) p2t.innerHTML = esc(s.story3d.panel2Title).replace(/\n/g, "<br>");
    }

    // Marquee
    const mb = $("marqueeBar"), mt = $("marqueeTrack");
    if (mb && mt && s.marquee) {
      mb.style.display = s.marquee.enabled === false ? "none" : "";
      const items = (s.marquee.items && s.marquee.items.length) ? s.marquee.items : DEFAULTS.sections.marquee.items;
      const spans = items.map(x => `<span>${esc(x)}</span>`).join("");
      mt.innerHTML = spans + spans;
    }

    // Home Products Section
    const hp = $("homeProducts");
    if (hp && s.homeProducts) {
      hp.style.display = s.homeProducts.enabled === false ? "none" : "";
      setText("hpEyebrow", s.homeProducts.eyebrow);
      setHeading("hpHeading", s.homeProducts.title, s.homeProducts.highlight);
      setText("hpSub", s.homeProducts.sub);
    }

    // About Section
    const ab = $("about");
    if (ab && s.about) {
      ab.style.display = s.about.enabled === false ? "none" : "";
      setText("aboutEyebrow", s.about.eyebrow);
      setHeading("aboutHeading", s.about.title, s.about.highlight);
      setText("aboutBody", s.about.body);
      const abt = $("aboutBtn");
      if (abt && s.about.btnText) abt.innerHTML = `${esc(s.about.btnText)} <span class="arrow">↗</span>`;
      const abi = $("aboutImg");
      if (abi && s.about.img) abi.src = s.about.img;
      setText("aboutCaption", s.about.caption);
    }

    // Products Page Heading
    if (s.productsPage) {
      setText("ppEyebrow", s.productsPage.eyebrow);
      setHeading("ppHeading", s.productsPage.title, s.productsPage.highlight);
      setText("ppSub", s.productsPage.sub);
    }

    // Why Page Headings
    if (s.whyPage) {
      setText("whyEyebrow", s.whyPage.whyEyebrow);
      setHeading("whyHeading", s.whyPage.whyTitle, s.whyPage.whyHighlight);
      setText("procEyebrow", s.whyPage.procEyebrow);
      setHeading("procHeading", s.whyPage.procTitle, s.whyPage.procHighlight);
    }

    // Gallery Section
    const gp = $("projects");
    if (gp && s.galleryPage) {
      gp.style.display = s.galleryPage.enabled === false ? "none" : "";
      setText("galEyebrow", s.galleryPage.eyebrow);
      setHeading("galHeading", s.galleryPage.title, s.galleryPage.highlight);
      setText("galNote", s.galleryPage.note);
    }

    // CTA Banner
    const ct = $("ctaSection");
    if (ct && s.cta) {
      ct.style.display = s.cta.enabled === false ? "none" : "";
      setText("ctaEyebrow", s.cta.eyebrow);
      setHeading("ctaHeading", s.cta.title, s.cta.highlight);
      setText("ctaSub", s.cta.sub);
      if (s.cta.btnPrimary) { const e = $("ctaBtn1"); if (e) e.textContent = s.cta.btnPrimary + " ↗"; }
      if (s.cta.btnSecondary) { const e = $("ctaBtn2"); if (e) e.textContent = s.cta.btnSecondary; }
      if (s.cta.btnWhatsapp) { const e = $("ctaBtnWa"); if (e) e.textContent = s.cta.btnWhatsapp + " ↗"; }
    }

    // Contact Page
    if (s.contactPage) {
      setText("cpEyebrow", s.contactPage.eyebrow);
      setHeading("cpHeading", s.contactPage.title, s.contactPage.highlight);
      setText("cpSub", s.contactPage.sub);
      setText("cpFormTitle", s.contactPage.formTitle);
      setText("cpFormSub", s.contactPage.formSub);
    }

    // Footer
    if (s.footer) {
      setText("footerIntro", s.footer.intro);
      setText("footerCol1", s.footer.col1Title);
      setText("footerCol2", s.footer.col2Title);
      setText("footerCol3", s.footer.col3Title);
      setText("footerRight", s.footer.taglineRight);
    }
    if (c.copyright) {
      const cr = $("copyrightText");
      if (cr) cr.textContent = c.copyright.replace("{year}", String(new Date().getFullYear()));
    } else {
      const y = $("year");
      if (y) y.textContent = new Date().getFullYear();
    }

    // Contact Details & WhatsApp
    setDetail("phoneText", c.phone, "phone");
    setDetail("whatsappText", c.whatsapp, "phone");
    setDetail("emailText", c.email, "email");
    setDetail("addressText", c.address);
    setDetail("footerEmail", c.email, "email");
    setDetail("footerPhone", c.phone, "phone");
    const hrRow = $("hoursRow"), hrTxt = $("hoursText");
    if (hrRow && hrTxt) {
      hrRow.style.display = c.hours ? "" : "none";
      hrTxt.textContent = c.hours || "";
    }

    if (c.whatsapp) {
      let waDigits = c.whatsapp.replace(/\D/g, "");
      if (waDigits.length === 10) waDigits = "91" + waDigits;
      const waUrl = "https://wa.me/" + waDigits;
      document.querySelectorAll(".whatsapp-link").forEach(a => {
        a.href = waUrl; a.target = "_blank"; a.rel = "noopener noreferrer";
      });
      const w = $("whatsappText");
      if (w) { w.href = waUrl; w.target = "_blank"; w.rel = "noopener noreferrer"; }
      let waf = $("waFloat");
      if (c.showWhatsappFloat !== false) {
        if (!waf) {
          waf = document.createElement("a");
          waf.id = "waFloat";
          waf.className = "wa-float";
          waf.target = "_blank";
          waf.rel = "noopener noreferrer";
          waf.innerHTML = "💬 WhatsApp";
          document.body.appendChild(waf);
        }
        waf.href = waUrl;
        waf.style.display = "inline-flex";
      } else if (waf) {
        waf.style.display = "none";
      }
    } else {
      const waf = $("waFloat");
      if (waf) waf.style.display = "none";
    }

    // Social Links
    const sl = $("socialLinks");
    if (sl) {
      const labels = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube", maps: "Location" };
      sl.innerHTML = Object.entries(c.social || {}).filter(([, u]) => !!u)
        .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${labels[k] || k}</a>`).join("");
    }
  }

  function renderProductCard(p, realIdx) {
    const subs = Array.isArray(p.subs) ? p.subs : [];
    const preview = subs.slice(0, 3);
    const chipsHtml = subs.length
      ? `<div class="sub-chips">
          ${preview.map(s => `<button type="button" class="sub-chip" data-open-sub="${realIdx}" data-sub-name="${esc(s.name)}">${esc(s.name)}</button>`).join("")}
          ${subs.length > 3 ? `<button type="button" class="sub-chip more" data-open-sub="${realIdx}">+${subs.length - 3} more</button>` : ""}
         </div>`
      : "";
    return `
      <article class="product-card reveal" data-open-sub="${realIdx}" role="button" tabindex="0" aria-label="View brands for ${esc(p.name)}" style="cursor:pointer">
        <div class="product-thumb">
          <img loading="lazy" decoding="async" src="${esc(p.img || FB)}" alt="${esc(p.name)}" onerror="this.onerror=null;this.src='${FB}'">
          ${subs.length ? `<span class="brand-badge">${subs.length} ${subs.length === 1 ? "Brand" : "Brands"}</span>` : ""}
        </div>
        <div class="product-info">
          <span class="product-index">MATERIAL / ${String(realIdx + 1).padStart(2, "0")}</span>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.desc)}</p>
          ${chipsHtml}
          <div class="product-links">
            <button type="button" class="btn primary" data-open-sub="${realIdx}">${subs.length ? "View Brands (" + subs.length + ")" : "View Details"} →</button>
            <a class="btn" href="contact.html?product=${encodeURIComponent(p.name)}">Quote ↗</a>
          </div>
        </div>
      </article>`;
  }

  function renderProductsSection() {
    const visibleProds = STATE.products.filter(p => p.visible !== false);

    // Footer product links
    const fpl = $("footerProdLinks");
    if (fpl) {
      fpl.innerHTML = visibleProds.slice(0, 5).map(p =>
        `<a href="products.html?product=${encodeURIComponent(p.name)}">${esc(p.name)}</a>`
      ).join("") + `<a href="products.html">All materials</a>`;
    }

    // Homepage preview grid
    const hpg = $("homeProductGrid");
    if (hpg) {
      hpg.innerHTML = visibleProds.map(p => renderProductCard(p, STATE.products.indexOf(p))).join("");
    }

    // Products Page grid + toolbar
    const pc = $("prodCats");
    if (pc) {
      pc.innerHTML = `<button type="button" class="cat-pill ${activeCat === "all" ? "on" : ""}" data-cat="all">All (${visibleProds.length})</button>` +
        visibleProds.map(p => `<button type="button" class="cat-pill ${activeCat === p.name ? "on" : ""}" data-cat="${esc(p.name)}">${esc(p.name)}</button>`).join("");
    }
    const pg = $("productGrid");
    if (pg) {
      const q = searchTerm.trim().toLowerCase();
      const filtered = visibleProds.filter(p => {
        if (activeCat !== "all" && p.name !== activeCat) return false;
        if (!q) return true;
        const inProd = p.name.toLowerCase().includes(q) || (p.desc || "").toLowerCase().includes(q);
        const inSub = (p.subs || []).some(s =>
          s.name.toLowerCase().includes(q) || (s.spec || "").toLowerCase().includes(q) || (s.desc || "").toLowerCase().includes(q)
        );
        return inProd || inSub;
      });
      pg.innerHTML = filtered.length
        ? filtered.map(p => renderProductCard(p, STATE.products.indexOf(p))).join("")
        : `<p class="muted" style="grid-column:1/-1;padding:30px 0">No matching products or brands found.</p>`;
    }

    // Contact Page Product & Sub-product Dropdowns
    const sel = $("product"), subSel = $("subproduct"), subWrap = $("subFieldWrap");
    if (sel) {
      const curVal = sel.value;
      sel.innerHTML = '<option value="">Select a product</option>' +
        visibleProds.map(p => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join("");
      const qp = new URLSearchParams(location.search).get("product");
      if (qp && visibleProds.some(p => p.name === qp)) sel.value = qp;
      else if (curVal && visibleProds.some(p => p.name === curVal)) sel.value = curVal;

      const syncSub = () => {
        if (!subSel || !subWrap) return;
        const chosen = visibleProds.find(p => p.name === sel.value);
        const subs = chosen && Array.isArray(chosen.subs) ? chosen.subs : [];
        if (subs.length) {
          subWrap.style.display = "";
          subSel.innerHTML = '<option value="">Any brand / Not sure</option>' +
            subs.map(s => `<option value="${esc(s.name)}">${esc(s.name)}${s.spec ? " (" + esc(s.spec) + ")" : ""}</option>`).join("");
          const qs = new URLSearchParams(location.search).get("sub");
          if (qs && subs.some(s => s.name === qs)) subSel.value = qs;
        } else {
          subWrap.style.display = "none";
          subSel.innerHTML = '<option value="">Any brand / Not sure</option>';
        }
      };
      if (!sel.dataset.wired) {
        sel.addEventListener("change", syncSub);
        sel.dataset.wired = "1";
      }
      syncSub();
    }
  }

  function renderOtherGrids() {
    const w = $("whyGrid");
    if (w) {
      w.innerHTML = STATE.why.map(x =>
        `<article class="why-card reveal"><span class="num">${esc(x.num)} / ADVANTAGE</span><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p></article>`
      ).join("");
    }
    const t = $("timeline");
    if (t) {
      t.innerHTML = STATE.process.map(x =>
        `<article class="step reveal"><div class="step-dot">${esc(x.num)}</div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p></article>`
      ).join("");
    }
    const g = $("galleryGrid");
    if (g) {
      g.innerHTML = STATE.gallery.map(x =>
        `<div class="gallery-item reveal"><img loading="lazy" decoding="async" src="${esc(x.img)}" alt="${esc(x.cap)}"><span>${esc(x.cap)}</span></div>`
      ).join("");
    }
    document.querySelectorAll(".reveal:not(.visible)").forEach(e => io.observe(e));
  }

  function lb(imgs, title, startIdx = 0) {
    let k = startIdx;
    const o = document.createElement("div");
    o.className = "lb";
    const kd = e => { if (e.key === "Escape") close(); };
    const close = () => { o.remove(); document.removeEventListener("keydown", kd); };
    const show = () => {
      o.innerHTML = `<button class="lbx" data-x aria-label="Close">✕</button>
        ${imgs.length > 1 ? '<button class="lbn l" data-d="-1" aria-label="Previous">‹</button><button class="lbn r" data-d="1" aria-label="Next">›</button>' : ""}
        <img src="${esc(imgs[k])}" alt="${esc(title)}">
        <span>${esc(title)} · ${k + 1}/${imgs.length}</span>`;
    };
    show();
    o.onclick = e => {
      const d = e.target.dataset;
      if (d.x !== undefined || e.target === o) close();
      else if (d.d) { k = (k + +d.d + imgs.length) % imgs.length; show(); }
    };
    document.addEventListener("keydown", kd);
    document.body.appendChild(o);
  }

  function openProductModal(idx, highlightSub = "") {
    const p = STATE.products[idx];
    if (!p) return;
    const old = $("subModal");
    if (old) old.remove();

    const subs = Array.isArray(p.subs) ? p.subs : [];
    const photos = [p.img || FB, ...(p.more || [])];
    const m = document.createElement("div");
    m.id = "subModal";
    m.className = "sub-modal";
    m.innerHTML = `
      <div class="sub-sheet" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
        <div class="sub-head">
          <div>
            <div class="eyebrow">PRODUCT CATEGORY · ${subs.length} ${subs.length === 1 ? "BRAND / SUB-PRODUCT" : "BRANDS / SUB-PRODUCTS"}</div>
            <h2>${esc(p.name)}</h2>
            <p>${esc(p.desc)}</p>
          </div>
          <button type="button" class="sub-close" data-mclose aria-label="Close">✕</button>
        </div>
        <div class="sub-body">
          ${photos.length ? `
            <div class="sub-gallery">
              ${photos.map((u, pi) => `<img src="${esc(u)}" alt="${esc(p.name)}" data-lb-idx="${pi}">`).join("")}
            </div>` : ""}
          ${subs.length ? `
            <h3 style="margin:0 0 12px;font-size:1.15rem">Available Brands &amp; Sub-products</h3>
            <div class="sub-grid">
              ${subs.map(s => `
                <article class="sub-card" style="${highlightSub === s.name ? "border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)" : ""}">
                  <img loading="lazy" decoding="async" src="${esc(s.img || p.img || FB)}" alt="${esc(s.name)}" onerror="this.onerror=null;this.src='${FB}'">
                  <div class="sub-card-body">
                    <div class="sub-card-top">
                      <h4>${esc(s.name)}</h4>
                      ${s.price ? `<span class="sub-price">${esc(s.price)}</span>` : ""}
                    </div>
                    ${s.spec ? `<span class="sub-spec">${esc(s.spec)}</span>` : ""}
                    <p>${esc(s.desc || p.desc)}</p>
                    <a class="btn primary sm" href="contact.html?product=${encodeURIComponent(p.name)}&sub=${encodeURIComponent(s.name)}">Request Price ↗</a>
                  </div>
                </article>`).join("")}
            </div>` : `
            <div style="padding:20px 0">
              <p class="muted">Direct enquiry available for ${esc(p.name)}.</p>
              <a class="btn primary" href="contact.html?product=${encodeURIComponent(p.name)}">Request Quote for ${esc(p.name)} ↗</a>
            </div>`}
        </div>
      </div>`;

    const close = () => { m.remove(); document.removeEventListener("keydown", kd); document.documentElement.style.overflow = ""; };
    const kd = e => { if (e.key === "Escape") close(); };
    m.addEventListener("click", e => {
      if (e.target === m || e.target.closest("[data-mclose]")) { close(); return; }
      const lbi = e.target.closest("[data-lb-idx]");
      if (lbi) lb(photos, p.name, +lbi.dataset.lbIdx);
    });
    document.addEventListener("keydown", kd);
    document.documentElement.style.overflow = "hidden";
    document.body.appendChild(m);
  }

  function renderAll() {
    applyTheme();
    applyBrandingAndMeta();
    applySectionsAndContact();
    renderProductsSection();
    renderOtherGrids();
  }

  function applyApiData(d) {
    STATE = JSON.parse(JSON.stringify(DEFAULTS));
    if (d) {
      if (d.config) deepMerge(STATE.config, d.config);
      if (d.config && typeof d.config.showWhatsappFloat === "boolean") STATE.config.showWhatsappFloat = d.config.showWhatsappFloat;
      if (d.theme) deepMerge(STATE.theme, d.theme);
      if (d.sections) {
        deepMerge(STATE.sections, d.sections);
        mergeSectionBool(STATE.sections, d.sections);
      }
      if (Array.isArray(d.products) && d.products.length) {
        STATE.products = d.products.map(p => ({
          name: p.name || "",
          desc: p.desc || "",
          img: p.img || "",
          more: Array.isArray(p.more) ? p.more : [],
          visible: p.visible !== false,
          subs: Array.isArray(p.subs) ? p.subs : []
        }));
      }
      if (Array.isArray(d.gallery) && d.gallery.length) STATE.gallery = d.gallery;
      if (Array.isArray(d.why) && d.why.length) STATE.why = d.why;
      if (Array.isArray(d.process) && d.process.length) STATE.process = d.process;
    }
    renderAll();
    // Auto-open product modal if ?product= is passed on products.html
    if ($("productGrid")) {
      const qp = new URLSearchParams(location.search).get("product");
      if (qp) {
        const idx = STATE.products.findIndex(p => p.name.toLowerCase() === qp.toLowerCase());
        if (idx >= 0) openProductModal(idx);
      }
    }
  }

  function loadAndRender() {
    // Instant stale-while-revalidate from sessionStorage for 0ms tab switching on mobile
    let cachedRaw = null;
    try {
      cachedRaw = sessionStorage.getItem("shripro_content_cache");
      if (cachedRaw) applyApiData(JSON.parse(cachedRaw));
    } catch {}
    return fetch("api.php?a=public")
      .then(r => (r.ok ? r.text() : null))
      .catch(() => null)
      .then(raw => {
        if (raw) {
          if (raw === cachedRaw) return;
          try { sessionStorage.setItem("shripro_content_cache", raw); } catch {}
          try { applyApiData(JSON.parse(raw)); } catch { applyApiData(null); }
        } else if (!cachedRaw) {
          applyApiData(null);
        }
      });
  }

  // Event wiring
  document.addEventListener("click", e => {
    // Allow direct Quote/anchor links inside a clickable product card to navigate normally
    if (e.target.closest("a[href]")) return;
    const openSub = e.target.closest("[data-open-sub]");
    if (openSub) {
      e.preventDefault();
      openProductModal(+openSub.dataset.openSub, openSub.dataset.subName || "");
      return;
    }
    const cat = e.target.closest("[data-cat]");
    if (cat) {
      activeCat = cat.dataset.cat;
      renderProductsSection();
      document.querySelectorAll(".reveal:not(.visible)").forEach(el => io.observe(el));
    }
  });

  const ps = $("prodSearch");
  if (ps) {
    ps.addEventListener("input", () => {
      searchTerm = ps.value;
      renderProductsSection();
      document.querySelectorAll(".reveal:not(.visible)").forEach(el => io.observe(el));
    });
  }

  // Enquiry Form — sends DIRECTLY to WhatsApp (not saved to admin panel)
  const f = $("enquiryForm");
  if (f) {
    const hp = document.createElement("input");
    hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off";
    hp.setAttribute("aria-hidden", "true"); hp.style.cssText = "position:absolute;left:-9999px";
    f.appendChild(hp);
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (hp.value) return;
      if (!f.reportValidity()) return;
      const v = Object.fromEntries(new FormData(f));
      const st = $("formStatus");
      const sName = STATE.config.siteName || "SHRIPRO TRADERS";
      const lines = [
        `*New Enquiry — ${sName}*`,
        `Name: ${v.name}`,
        `Phone: ${v.phone}`,
        v.email ? `Email: ${v.email}` : "",
        `Product: ${v.product}`,
        v.subproduct ? `Brand / Sub-product: ${v.subproduct}` : "",
        v.quantity ? `Quantity: ${v.quantity}` : "",
        v.location ? `Delivery Location: ${v.location}` : "",
        v.message ? `Message: ${v.message}` : ""
      ].filter(Boolean);
      const body = lines.join("\n");
      let waDigits = (STATE.config.whatsapp || "").replace(/\D/g, "");
      if (waDigits.length === 10) waDigits = "91" + waDigits;
      if (waDigits) {
        const waUrl = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(body);
        const w = window.open(waUrl, "_blank", "noopener,noreferrer");
        st.textContent = "Opening WhatsApp with your details — press Send there.";
        const a = document.createElement("a");
        a.href = waUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = " Open WhatsApp ↗";
        a.style.marginLeft = "8px";
        a.style.textDecoration = "underline";
        st.appendChild(a);
        if (!w && innerWidth <= 860) location.href = waUrl;
      } else if (STATE.config.email) {
        location.href = "mailto:" + STATE.config.email + "?subject=" + encodeURIComponent("Building materials enquiry — " + v.product) + "&body=" + encodeURIComponent(body);
      } else {
        st.textContent = "WhatsApp number not configured. Please call us.";
      }
    });
  }

  const topbar = $("topbar");
  const scrollBar = $("scrollProgress");
  if (topbar || scrollBar) {
    let ticking = false;
    let lastScrolled = false;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        if (topbar) {
          const isScrolled = y > 30;
          if (isScrolled !== lastScrolled) {
            lastScrolled = isScrolled;
            topbar.classList.toggle("scrolled", isScrolled);
          }
        }
        if (scrollBar) {
          const h = Math.max(1, document.documentElement.scrollHeight - innerHeight);
          scrollBar.style.transform = `scaleX(${Math.min(1, y / h).toFixed(4)})`;
        }
        ticking = false;
      });
    }, { passive: true });
  }
  // Premium 3D spotlight + gentle tilt on product cards (desktop pointer devices only)
  if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.addEventListener("pointermove", e => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      const rx = ((y / r.height) - 0.5) * -5;
      const ry = ((x / r.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    }, { passive: true });
    document.addEventListener("pointerout", e => {
      const card = e.target.closest(".product-card");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    }, { passive: true });
  }
  const toggle = $("menuToggle"), nav = $("navlinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const o = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(o));
      toggle.textContent = o ? "✕" : "☰";
    });
  }
  const hideLoader = () => { const l = $("loader"); if (l) l.classList.add("done"); };
  hideLoader();

  // Cinematic 3D Intro controller (plays once per session, faster on mobile, instant skip)
  (() => {
    const intro = $("intro3d");
    if (!intro) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = (() => { try { return sessionStorage.getItem("shripro_intro_seen") === "1"; } catch { return false; } })();
    const closeIntro = () => {
      intro.classList.add("done");
      try { sessionStorage.setItem("shripro_intro_seen", "1"); } catch {}
      setTimeout(() => { if (intro.parentNode) intro.remove(); }, 600);
    };
    if (reduced || seen) {
      intro.remove();
      return;
    }
    const skip = $("introSkip");
    if (skip) skip.addEventListener("click", closeIntro);
    setTimeout(closeIntro, innerWidth <= 860 ? 1050 : 1750);
  })();

  // Inject Native-App Mobile Bottom Dock across all pages
  (() => {
    if ($("mobileDock")) return;
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const is = p => path === p || (p === "index.html" && path === "");
    const dock = document.createElement("nav");
    dock.id = "mobileDock";
    dock.className = "mobile-dock";
    dock.setAttribute("aria-label", "Mobile navigation");
    dock.innerHTML = `
      <a href="index.html" class="${is("index.html") ? "on" : ""}">
        <svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>
        <span>Home</span>
      </a>
      <a href="products.html" class="${is("products.html") ? "on" : ""}">
        <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
        <span>Products</span>
      </a>
      <a href="why.html" class="${is("why.html") ? "on" : ""}">
        <svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/></svg>
        <span>Why Us</span>
      </a>
      <a href="contact.html" class="${is("contact.html") ? "on" : ""}">
        <svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>
        <span>Contact</span>
      </a>
      <a href="contact.html#enquiryForm" class="dock-cta">
        <svg viewBox="0 0 24 24"><path d="M13 2 3 14h8l-1 8 10-12h-8z"/></svg>
        <span>Quote</span>
      </a>
    `;
    document.body.appendChild(dock);
    // Prefetch target page immediately on touch/pointer down for instant tab switch
    const prefetched = new Set();
    dock.addEventListener("pointerdown", e => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const url = a.getAttribute("href").split("#")[0];
      if (!url || prefetched.has(url) || url === path) return;
      prefetched.add(url);
      const lk = document.createElement("link");
      lk.rel = "prefetch";
      lk.href = url;
      document.head.appendChild(lk);
    }, { passive: true });
  })();

  // Register Android / PWA Service Worker & handle "Install App" prompt
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }, { once: true });
  }
  let deferredPrompt = null;
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPrompt = e;
    if ($("pwaInstallBtn")) return;
    const btn = document.createElement("button");
    btn.id = "pwaInstallBtn";
    btn.type = "button";
    btn.className = "pwa-install";
    btn.innerHTML = "📲 Install App";
    btn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch {}
      deferredPrompt = null;
      btn.remove();
    });
    document.body.appendChild(btn);
  });
  addEventListener("appinstalled", () => {
    const btn = $("pwaInstallBtn");
    if (btn) btn.remove();
  });

  window.ShriproSite = { reload: loadAndRender, openProductModal };
  loadAndRender();

  /* Admin: add #admin to any page URL */
  (() => {
    let l = 0;
    const chk = () => {
      if (location.hash === "#admin") {
        if (!l) {
          l = 1;
          const s = document.createElement("script");
          s.src = "admin/admin.js?v=2";
          document.body.appendChild(s);
        } else if (window.ShriproAdmin) window.ShriproAdmin.open();
      } else if (window.ShriproAdmin) {
        window.ShriproAdmin.close();
      }
    };
    addEventListener("hashchange", chk);
    chk();
  })();
})();
