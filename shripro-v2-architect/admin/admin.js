(() => {
  const API = "api.php";
  let csrf = "", root;
  const clone = o => JSON.parse(JSON.stringify(o));
  const DEF = () => clone(window.SHRIPRO_DEFAULTS || {});
  let S = {
    tab: "enq",
    enqFilter: "all",
    enqSearch: "",
    openSubs: {},
    user: "",
    enq: [],
    cfg: {},
    theme: {},
    sec: {},
    prods: [],
    gal: [],
    why: [],
    proc: []
  };

  const css = `
#shAdmin{position:fixed;inset:0;z-index:9999;overflow:auto;background:#0b1324;color:#f8fafc;font:15px/1.55 "Inter",system-ui,sans-serif}
#shAdmin *{box-sizing:border-box}
#shAdmin em{font-style:normal;color:#60a5fa}
#shAdmin .m{color:#cbd5e1;font-size:13.5px}
#shAdmin input,#shAdmin textarea,#shAdmin select{width:100%;background:#0f172a;border:1px solid rgba(203,213,225,.25);color:#f8fafc;padding:10px 12px;border-radius:6px;margin:4px 0 12px;font-size:14px}
#shAdmin input[type=color]{padding:3px;height:42px;cursor:pointer}
#shAdmin input[type=checkbox]{width:auto;margin:0 8px 0 0;transform:scale(1.15);cursor:pointer}
#shAdmin input[type=range]{padding:0;margin:6px 0 12px}
#shAdmin input:focus,#shAdmin textarea:focus,#shAdmin select:focus{outline:0;border-color:#60a5fa}
#shAdmin label{display:block;font:600 11px "DM Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#93c5fd;margin-top:4px}
#shAdmin label.chk{display:inline-flex;align-items:center;font:600 13px "Inter",sans-serif;text-transform:none;letter-spacing:0;color:#f8fafc;cursor:pointer;margin:6px 14px 10px 0}
#shAdmin .b{background:#16233d;border:1px solid rgba(203,213,225,.28);color:#f8fafc;padding:9px 15px;border-radius:6px;font:700 12px "Inter",sans-serif;letter-spacing:.04em;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
#shAdmin .b:hover{border-color:#60a5fa;background:#1e2f4f}
#shAdmin .b.p{background:#3b82f6;border-color:#3b82f6;color:#ffffff}
#shAdmin .b.p:hover{background:#2563eb}
#shAdmin .b.d{color:#fca5a5;border-color:rgba(248,113,113,.35)}
#shAdmin .b.d:hover{background:rgba(239,68,68,.15)}
#shAdmin .b.sm{padding:6px 11px;font-size:11.5px}
#shAdmin .box{max-width:420px;margin:10vh auto;padding:32px;background:#16233d;border:1px solid rgba(203,213,225,.2);border-radius:10px}
#shAdmin .bd{font-weight:800;letter-spacing:.1em;font-size:15px;margin-bottom:16px}
#shAdmin .err{color:#fca5a5;min-height:20px;margin-bottom:8px;font-size:13.5px}
#shAdmin .l{display:block;margin-top:16px;color:#93c5fd;font-size:13px}
#shAdmin header{position:sticky;top:0;z-index:10;background:rgba(11,19,36,.95);backdrop-filter:blur(14px);border-bottom:1px solid rgba(203,213,225,.18);padding:12px 3vw;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
#shAdmin header .tabs{display:flex;gap:4px;flex:1;flex-wrap:wrap}
#shAdmin .tab{background:none;border:0;color:#cbd5e1;padding:8px 11px;cursor:pointer;font:600 12.5px "Inter",sans-serif;border-radius:6px;transition:.15s}
#shAdmin .tab:hover{background:rgba(255,255,255,.06);color:#fff}
#shAdmin .tab.on{background:#3b82f6;color:#fff}
#shAdmin main{max-width:1080px;margin:0 auto;padding:24px 3vw 90px}
#shAdmin h2{font-size:24px;letter-spacing:-.02em;margin:0 0 6px}
#shAdmin h3{font-size:17px;margin:0 0 10px;color:#fff}
#shAdmin .card{background:#16233d;border:1px solid rgba(203,213,225,.18);border-radius:10px;padding:18px;margin:14px 0}
#shAdmin .subbox{background:#0f192e;border:1px solid rgba(96,165,250,.28);border-radius:8px;padding:14px;margin-top:14px}
#shAdmin .subcard{background:#16233d;border:1px solid rgba(203,213,225,.16);border-radius:8px;padding:14px;margin:10px 0}
#shAdmin .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
#shAdmin .g{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
#shAdmin .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
#shAdmin .cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin:10px 0}
#shAdmin .cpick{display:flex;gap:8px;align-items:center}
#shAdmin .cpick input[type=color]{width:52px;flex-shrink:0;margin:4px 0 12px}
#shAdmin .pimg{width:92px;height:92px;object-fit:cover;background:#0f172a;border:1px solid rgba(203,213,225,.2);border-radius:6px;flex-shrink:0}
#shAdmin .logo-prev{height:44px;max-width:200px;object-fit:contain;background:#0f172a;border:1px solid rgba(203,213,225,.2);border-radius:6px;padding:6px}
#shAdmin .pill{font:600 11px "DM Mono",monospace;padding:3px 9px;border-radius:999px;background:rgba(59,130,246,.18);border:1px solid rgba(96,165,250,.4);color:#93c5fd}
#shAdmin .preset{padding:12px;border-radius:8px;border:1px solid rgba(203,213,225,.22);cursor:pointer;text-align:left;background:#0f192e;color:#f8fafc;transition:.2s}
#shAdmin .preset:hover,#shAdmin .preset.on{border-color:#60a5fa;box-shadow:0 0 0 2px #3b82f6}
#shAdmin .swatches{display:flex;gap:5px;margin-top:8px}
#shAdmin .swatches i{width:20px;height:20px;border-radius:4px;border:1px solid rgba(255,255,255,.2);display:inline-block}
#shAdmin .toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#3b82f6;color:#fff;padding:11px 20px;border-radius:8px;font-weight:700;z-index:20;box-shadow:0 12px 30px rgba(0,0,0,.4)}
#shAdmin .savebar{position:sticky;bottom:14px;z-index:8;background:rgba(15,23,42,.95);backdrop-filter:blur(10px);border:1px solid rgba(96,165,250,.35);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:20px;box-shadow:0 12px 32px rgba(0,0,0,.45)}
#shAdmin a{color:#93c5fd}
@media(max-width:700px){#shAdmin .g,#shAdmin .g3{grid-template-columns:1fr}}
`;

  const $ = s => root.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  async function api(a, body) {
    const o = { method: body ? "POST" : "GET", headers: { "X-CSRF": csrf }, credentials: "same-origin" };
    if (body instanceof FormData) o.body = body;
    else if (body) { o.body = JSON.stringify(body); o.headers["Content-Type"] = "application/json"; }
    const r = await fetch(API + "?a=" + a, o);
    let j;
    try { j = await r.json(); } catch (e) { throw new Error("Server se jawab nahi mila (api.php check karo)"); }
    if (!r.ok) throw new Error(j.error || "Error");
    return j;
  }

  function toast(t) {
    const e = document.createElement("div");
    e.className = "toast";
    e.textContent = t;
    root.appendChild(e);
    setTimeout(() => e.remove(), 2500);
  }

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

  function mergeBools(target, src) {
    if (!src || typeof src !== "object") return;
    for (const k of Object.keys(src)) {
      if (typeof src[k] === "boolean") target[k] = src[k];
      else if (typeof src[k] === "object" && src[k] !== null && !Array.isArray(src[k]) && target[k]) mergeBools(target[k], src[k]);
    }
  }

  function open() {
    if (root) return;
    root = document.createElement("div");
    root.id = "shAdmin";
    root.innerHTML = "<style>" + css + '</style><div id="shA"></div>';
    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";
    wire();
    init();
  }

  function close() {
    if (!root) return;
    root.remove();
    root = null;
    document.documentElement.style.overflow = "";
  }
  window.ShriproAdmin = { open, close };

  async function init() {
    try {
      const s = await api("status");
      csrf = s.csrf;
      if (s.setup) return auth(true);
      if (!s.auth) return auth(false);
      await load();
    } catch (e) {
      $("#shA").innerHTML = '<div class="box"><p class="err">' + esc(e.message) + "</p></div>";
    }
  }

  function auth(setup) {
    $("#shA").innerHTML = `
      <div class="box">
        <div class="bd">SHRI<em>PRO</em> ADMIN</div>
        <h2>${setup ? "Pehli baar setup" : "Admin Login"}</h2>
        <p class="m">${setup ? "Apna admin username aur password set karo (8+ characters)." : "Website customize karne ke liye login karo."}</p>
        <input id="u" placeholder="Username" autocomplete="username">
        <input id="p" type="password" placeholder="Password" autocomplete="${setup ? "new-password" : "current-password"}">
        <div class="err" id="e"></div>
        <button class="b p" id="go">${setup ? "Account banao" : "Login"}</button>
        <a class="l" href="#" data-act="back">← Website par wapas</a>
      </div>`;
    const go = async () => {
      try {
        await api(setup ? "setup" : "login", { user: $("#u").value, pass: $("#p").value });
        await init();
      } catch (x) { $("#e").textContent = x.message; }
    };
    $("#go").onclick = go;
    $("#p").onkeydown = e => { if (e.key === "Enter") go(); };
  }

  async function load() {
    const r = await api("get");
    S.user = r.user;
    S.enq = r.enquiries || [];
    const d = DEF();
    const c = r.content || {};

    S.cfg = deepMerge(clone(d.config), c.config || {});
    if (c.config && typeof c.config.showWhatsappFloat === "boolean") S.cfg.showWhatsappFloat = c.config.showWhatsappFloat;

    S.theme = deepMerge(clone(d.theme), c.theme || {});
    S.sec = deepMerge(clone(d.sections), c.sections || {});
    mergeBools(S.sec, c.sections || {});

    S.prods = (Array.isArray(c.products) && c.products.length ? clone(c.products) : clone(d.products))
      .map(p => Object.assign({ more: [], visible: true, subs: [] }, p));
    S.gal = Array.isArray(c.gallery) && c.gallery.length ? clone(c.gallery) : clone(d.gallery);
    S.why = Array.isArray(c.why) && c.why.length ? clone(c.why) : clone(d.why);
    S.proc = Array.isArray(c.process) && c.process.length ? clone(c.process) : clone(d.process);

    render();
  }

  const saveBar = () => `
    <div class="savebar">
      <span class="m">Changes save karte hi live website par turant apply ho jayenge.</span>
      <div class="row">
        <button class="b p" data-act="save">Save All Changes ✓</button>
      </div>
    </div>`;

  function imgField(labelTxt, path, val, upType, idx1, idx2) {
    const upAttr = idx2 !== undefined ? `data-up="${upType}" data-i="${idx1}" data-j="${idx2}"` : (idx1 !== undefined ? `data-up="${upType}" data-i="${idx1}"` : `data-up="${upType}"`);
    return `
      <label>${labelTxt}</label>
      <div class="row" style="align-items:center">
        <input style="flex:1;min-width:180px;margin:4px 0" data-k="${path}" value="${esc(val || "")}" placeholder="uploads/... ya https://...">
        <label class="b sm" style="margin:0;cursor:pointer">Upload<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden ${upAttr}></label>
      </div>`;
  }

  function render() {
    const newCount = S.enq.filter(e => e.status === "new").length;
    const T = [
      ["enq", `Enquiries (${newCount})`],
      ["prod", "Products & Brands"],
      ["brand", "Logo & Brand"],
      ["theme", "Theme & Fonts"],
      ["sec", "Hero & Sections"],
      ["why", "Why & Process"],
      ["gal", "Gallery"],
      ["set", "Contact & Footer"],
      ["acc", "Backup & Account"]
    ];
    $("#shA").innerHTML = `
      <header>
        <b style="letter-spacing:.08em">SHRI<em>PRO</em> CMS</b>
        <div class="tabs">${T.map(t => `<button class="tab ${S.tab === t[0] ? "on" : ""}" data-act="tab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>
        <button class="b sm" data-act="back">← Website Dekho</button>
      </header>
      <main>${view()}</main>`;
  }

  function view() {
    if (S.tab === "enq") {
      const q = S.enqSearch.trim().toLowerCase();
      const l = S.enq.filter(e => {
        if (S.enqFilter !== "all" && e.status !== S.enqFilter) return false;
        if (!q) return true;
        return [e.name, e.phone, e.product, e.subproduct, e.location, e.message].some(v => (v || "").toLowerCase().includes(q));
      });
      return `
        <h2>Customer Enquiries</h2>
        <div class="row" style="margin:12px 0">
          <input style="width:260px;margin:0" id="enqSearch" placeholder="Search name, product, brand..." value="${esc(S.enqSearch)}">
          <select style="width:auto;margin:0" data-act="filter">
            ${["all", "new", "contacted", "closed"].map(x => `<option ${S.enqFilter === x ? "selected" : ""}>${x}</option>`).join("")}
          </select>
          <button class="b" data-act="csv">Export CSV</button>
        </div>` +
        (l.length ? l.map(e => `
          <div class="card">
            <div class="row" style="justify-content:space-between">
              <b>${esc(e.name)}</b>
              <span class="m">${new Date(e.time).toLocaleString("en-IN")}</span>
            </div>
            <p class="m" style="margin:6px 0">
              <span class="pill">${esc(e.product)}</span>
              ${e.subproduct ? ` <span class="pill">Brand: ${esc(e.subproduct)}</span>` : ""}
              ${e.quantity ? " · Qty: " + esc(e.quantity) : ""}
              ${e.location ? " · " + esc(e.location) : ""}
            </p>
            ${e.message ? `<p style="margin:8px 0">${esc(e.message)}</p>` : ""}
            <div class="row">
              <a href="tel:${esc(e.phone)}">${esc(e.phone)}</a>
              ${e.email ? `<a href="mailto:${esc(e.email)}">${esc(e.email)}</a>` : ""}
              <a target="_blank" rel="noopener" href="https://wa.me/${esc(e.phone.replace(/\D/g, ""))}">WhatsApp</a>
              <span style="flex:1"></span>
              <select style="width:auto;margin:0" data-act="st" data-id="${e.id}">
                ${["new", "contacted", "closed"].map(x => `<option ${e.status === x ? "selected" : ""}>${x}</option>`).join("")}
              </select>
              <button class="b d sm" data-act="edel" data-id="${e.id}">Delete</button>
            </div>
          </div>`).join("") : '<p class="m">Koi enquiry nahi mili.</p>');
    }

    if (S.tab === "prod") {
      return `
        <h2>Products &amp; Sub-products (Brands)</h2>
        <p class="m">Har Main Product (jaise <b>Cement</b>) ke andar aap apne marzi ke <b>Brands / Sub-products</b> (jaise UltraTech, Ambuja, ACC) add aur edit kar sakte hain.</p>
        ${S.prods.map((p, i) => {
          const subs = p.subs || [];
          const isOpen = !!S.openSubs[i];
          return `
          <div class="card">
            <div class="row" style="align-items:flex-start;flex-wrap:nowrap">
              ${p.img ? `<img class="pimg" src="${esc(p.img)}" alt="">` : '<div class="pimg"></div>'}
              <div style="flex:1;min-width:0">
                <div class="row" style="justify-content:space-between">
                  <span class="pill">PRODUCT #${i + 1} · ${subs.length} BRANDS</span>
                  <label class="chk"><input type="checkbox" data-chk="p.${i}.visible" ${p.visible !== false ? "checked" : ""}>Show on Website</label>
                </div>
                <label>Product Name</label>
                <input data-k="p.${i}.name" value="${esc(p.name)}">
                <label>Description</label>
                <textarea rows="2" data-k="p.${i}.desc">${esc(p.desc)}</textarea>
                ${imgField("Main Image URL", `p.${i}.img`, p.img, "prod", i)}
              </div>
            </div>

            <label>Extra Gallery Photos (${(p.more || []).length})</label>
            <div class="row" style="margin-bottom:10px">
              ${(p.more || []).map((u, j) => `
                <span style="position:relative">
                  <img class="pimg" style="width:60px;height:60px" src="${esc(u)}" alt="">
                  <button class="b d sm" style="position:absolute;top:0;right:0;padding:0 6px" data-act="mdel" data-i="${i}" data-j="${j}">×</button>
                </span>`).join("")}
              <label class="b sm" style="cursor:pointer;margin:0">+ Add Photos<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden data-up="prodmore" data-i="${i}"></label>
            </div>

            <div class="row">
              <button class="b p sm" data-act="tsubs" data-i="${i}">${isOpen ? "▼" : "▶"} Manage Sub-products / Brands (${subs.length})</button>
              <button class="b sm" data-act="up" data-i="${i}">↑ Up</button>
              <button class="b sm" data-act="dn" data-i="${i}">↓ Down</button>
              <button class="b d sm" data-act="pdel" data-i="${i}">Remove Product</button>
            </div>

            ${isOpen ? `
              <div class="subbox">
                <div class="row" style="justify-content:space-between;margin-bottom:8px">
                  <b>${esc(p.name || "Product")} ke andar ke Brands / Sub-products</b>
                  <button class="b p sm" data-act="sadd" data-i="${i}">+ Add Brand / Sub-product</button>
                </div>
                ${subs.length ? subs.map((sb, j) => `
                  <div class="subcard">
                    <div class="row" style="align-items:flex-start;flex-wrap:nowrap">
                      ${sb.img ? `<img class="pimg" style="width:72px;height:72px" src="${esc(sb.img)}" alt="">` : '<div class="pimg" style="width:72px;height:72px"></div>'}
                      <div style="flex:1;min-width:0">
                        <div class="g">
                          <div><label>Brand / Sub-product Name</label><input data-k="sub.${i}.${j}.name" value="${esc(sb.name)}" placeholder="e.g. UltraTech Cement"></div>
                          <div><label>Grade / Spec / Unit</label><input data-k="sub.${i}.${j}.spec" value="${esc(sb.spec)}" placeholder="e.g. OPC 53 · 50 kg bag"></div>
                        </div>
                        <div class="g">
                          <div><label>Price (Optional)</label><input data-k="sub.${i}.${j}.price" value="${esc(sb.price)}" placeholder="e.g. ₹395 / bag (blank = Quote)"></div>
                          <div>${imgField("Brand Image (Optional)", `sub.${i}.${j}.img`, sb.img, "sub", i, j)}</div>
                        </div>
                        <label>Short Description</label>
                        <textarea rows="2" data-k="sub.${i}.${j}.desc">${esc(sb.desc)}</textarea>
                        <div class="row">
                          <button class="b sm" data-act="sup" data-i="${i}" data-j="${j}">↑</button>
                          <button class="b sm" data-act="sdn" data-i="${i}" data-j="${j}">↓</button>
                          <button class="b d sm" data-act="sdel" data-i="${i}" data-j="${j}">Remove Brand</button>
                        </div>
                      </div>
                    </div>
                  </div>`).join("") : '<p class="m">Abhi koi brand/sub-product add nahi hai. Upar "+ Add Brand / Sub-product" par click karein.</p>'}
              </div>` : ""}
          </div>`;
        }).join("")}
        <div class="row"><button class="b" data-act="padd">+ Add Main Product</button></div>
        ${saveBar()}`;
    }

    if (S.tab === "brand") {
      return `
        <h2>Logo, Business Name &amp; SEO</h2>
        <p class="m">Yahan se aap website ka logo, business name, tagline, aur browser tab title sab badal sakte hain.</p>
        <div class="card">
          <h3>Business Identity</h3>
          <div class="g">
            <div><label>Website / Business Name</label><input data-k="cfg.siteName" value="${esc(S.cfg.siteName)}"></div>
            <div><label>Highlight Word (Accent Color mein)</label><input data-k="cfg.siteAccent" value="${esc(S.cfg.siteAccent)}" placeholder="e.g. PRO"></div>
            <div><label>Tagline / Slogan</label><input data-k="cfg.tagline" value="${esc(S.cfg.tagline)}"></div>
            <div><label>Browser Tab Title (SEO)</label><input data-k="cfg.metaTitle" value="${esc(S.cfg.metaTitle)}" placeholder="e.g. SHRIPRO TRADERS | Building Materials"></div>
          </div>
          <label>SEO Meta Description</label>
          <textarea rows="2" data-k="cfg.metaDesc">${esc(S.cfg.metaDesc)}</textarea>
        </div>

        <div class="card">
          <h3>Website Logo &amp; Favicon</h3>
          <div class="row" style="margin:10px 0">
            ${S.cfg.logo ? `<img class="logo-prev" src="${esc(S.cfg.logo)}" alt="Logo preview" style="height:${S.cfg.logoHeight || 38}px">` : '<span class="m">Abhi koi custom logo image uploaded nahi hai (Text logo dikh raha hai).</span>'}
            ${S.cfg.logo ? `<button class="b d sm" data-act="clrlogo">Remove Logo Image</button>` : ""}
          </div>
          ${imgField("Logo Image (PNG/JPG/WEBP)", "cfg.logo", S.cfg.logo, "logo")}
          <div class="g">
            <div>
              <label>Logo Display Mode</label>
              <select data-k="cfg.logoMode">
                <option value="both" ${S.cfg.logoMode === "both" ? "selected" : ""}>Logo Image + Business Name</option>
                <option value="logo" ${S.cfg.logoMode === "logo" ? "selected" : ""}>Sirf Logo Image</option>
                <option value="text" ${S.cfg.logoMode === "text" ? "selected" : ""}>Sirf Business Name Text</option>
              </select>
            </div>
            <div>
              <label>Logo Height (${S.cfg.logoHeight || 38}px)</label>
              <input type="range" min="24" max="80" data-k="cfg.logoHeight" value="${S.cfg.logoHeight || 38}">
            </div>
          </div>
          ${imgField("Favicon (Browser Tab Icon)", "cfg.favicon", S.cfg.favicon, "favicon")}
        </div>
        ${saveBar()}`;
    }

    if (S.tab === "theme") {
      const TH = window.SHRIPRO_THEMES || {};
      const FN = window.SHRIPRO_FONTS || ["Plus Jakarta Sans", "Inter"];
      const t = S.theme;
      return `
        <h2>Theme Colors &amp; Fonts</h2>
        <p class="m">Ek click mein high-contrast theme chunein ya har color aur font apni marzi se set karein.</p>

        <div class="card">
          <h3>Curated High-Contrast Presets</h3>
          <div class="g3">
            ${Object.entries(TH).map(([k, p]) => `
              <button type="button" class="preset ${t.preset === k ? "on" : ""}" data-act="preset" data-v="${k}">
                <b>${esc(p.label)}</b>
                <div class="swatches">
                  <i style="background:${p.bg}" title="Background"></i>
                  <i style="background:${p.panel}" title="Card"></i>
                  <i style="background:${p.ink}" title="Text"></i>
                  <i style="background:${p.accent}" title="Accent"></i>
                </div>
              </button>`).join("")}
          </div>
        </div>

        <div class="card">
          <h3>Custom Colors &amp; Contrast</h3>
          <div class="g">
            <div>
              <label>Theme Polarity (Header/Inputs/3D)</label>
              <select data-k="th.mode">
                <option value="dark" ${t.mode === "dark" ? "selected" : ""}>Dark Theme</option>
                <option value="light" ${t.mode === "light" ? "selected" : ""}>Light Theme</option>
              </select>
            </div>
            <div>
              <label>Card Corner Radius (${t.radius ?? 8}px)</label>
              <input type="range" min="0" max="20" data-k="th.radius" value="${t.radius ?? 8}">
            </div>
          </div>
          <div class="cgrid">
            ${[
              ["bg", "Main Background"],
              ["bg2", "Alt Section BG"],
              ["panel", "Card Surface"],
              ["ink", "Primary Text"],
              ["muted", "Secondary Text"],
              ["accent", "Brand / Button Color"],
              ["accentInk", "Button Text Color"]
            ].map(([k, lbl]) => `
              <div>
                <label>${lbl}</label>
                <div class="cpick">
                  <input type="color" data-k="th.${k}" value="${esc(t[k] || "#3b82f6")}">
                  <input data-k="th.${k}" value="${esc(t[k] || "")}">
                </div>
              </div>`).join("")}
          </div>
        </div>

        <div class="card">
          <h3>Fonts &amp; Readability</h3>
          <div class="g3">
            <div>
              <label>Heading Font</label>
              <select data-k="th.headingFont">${FN.map(f => `<option ${t.headingFont === f ? "selected" : ""}>${esc(f)}</option>`).join("")}</select>
            </div>
            <div>
              <label>Body Font</label>
              <select data-k="th.bodyFont">${FN.map(f => `<option ${t.bodyFont === f ? "selected" : ""}>${esc(f)}</option>`).join("")}</select>
            </div>
            <div>
              <label>Base Font Size (${t.fontSize || 16}px)</label>
              <input type="range" min="14" max="19" data-k="th.fontSize" value="${t.fontSize || 16}">
            </div>
          </div>
          <div style="margin-top:12px;padding:18px;border-radius:${t.radius ?? 8}px;background:${esc(t.bg)};color:${esc(t.ink)};border:1px solid rgba(148,163,184,.35)">
            <div style="font-size:12px;color:${esc(t.accent)};font-weight:700;letter-spacing:.1em;text-transform:uppercase">Live Readability Preview</div>
            <div style="font-size:22px;font-weight:800;margin:6px 0;font-family:'${esc(t.headingFont)}',sans-serif">${esc(S.cfg.siteName || "SHRIPRO TRADERS")} — Heading Sample</div>
            <p style="margin:0 0 12px;color:${esc(t.muted)};font-size:${t.fontSize || 16}px;font-family:'${esc(t.bodyFont)}',sans-serif">Ye preview dikhata hai ki aapke chune hue colors aur fonts par text kitna saaf aur readable dikhega.</p>
            <span style="display:inline-block;padding:8px 16px;border-radius:${t.radius ?? 8}px;background:${esc(t.accent)};color:${esc(t.accentInk)};font-weight:700;font-size:13px">Primary Button</span>
          </div>
        </div>
        ${saveBar()}`;
    }

    if (S.tab === "sec") {
      const s = S.sec;
      return `
        <h2>Header, Hero &amp; Home Sections</h2>
        <p class="m">Website ke saare sections ki headings, texts, photos aur visibility yahan se control karein.</p>

        <div class="card">
          <h3>Header Navigation</h3>
          <div class="row">
            <label class="chk"><input type="checkbox" data-chk="sec.nav.showHome" ${s.nav.showHome !== false ? "checked" : ""}>Home</label>
            <label class="chk"><input type="checkbox" data-chk="sec.nav.showProducts" ${s.nav.showProducts !== false ? "checked" : ""}>Products</label>
            <label class="chk"><input type="checkbox" data-chk="sec.nav.showWhy" ${s.nav.showWhy !== false ? "checked" : ""}>Why SHRIPRO</label>
            <label class="chk"><input type="checkbox" data-chk="sec.nav.showContact" ${s.nav.showContact !== false ? "checked" : ""}>Contact</label>
          </div>
          <div class="g">
            <div><label>Home Link Text</label><input data-k="sec.nav.home" value="${esc(s.nav.home)}"></div>
            <div><label>Products Link Text</label><input data-k="sec.nav.products" value="${esc(s.nav.products)}"></div>
            <div><label>Why Link Text</label><input data-k="sec.nav.why" value="${esc(s.nav.why)}"></div>
            <div><label>Contact Link Text</label><input data-k="sec.nav.contact" value="${esc(s.nav.contact)}"></div>
          </div>
          <label>Top Right CTA Button Text</label>
          <input data-k="sec.nav.ctaText" value="${esc(s.nav.ctaText)}">
        </div>

        <div class="card">
          <h3>Hero Banner (Home Top)</h3>
          <div class="row">
            <label class="chk"><input type="checkbox" data-chk="sec.hero.showStamp" ${s.hero.showStamp !== false ? "checked" : ""}>Show Round Stamp Badge</label>
            <label class="chk"><input type="checkbox" data-chk="sec.hero.show3d" ${s.hero.show3d !== false ? "checked" : ""}>Show 3D Cubes Effect</label>
          </div>
          <label>Eyebrow Tag</label><input data-k="sec.hero.eyebrow" value="${esc(s.hero.eyebrow)}">
          <div class="g">
            <div><label>Main Headline (Part 1)</label><input data-k="sec.hero.title" value="${esc(s.hero.title)}"></div>
            <div><label>Highlighted Headline (Part 2)</label><input data-k="sec.hero.highlight" value="${esc(s.hero.highlight)}"></div>
          </div>
          <label>Subtitle</label><textarea rows="2" data-k="sec.hero.sub">${esc(s.hero.sub)}</textarea>
          <div class="g">
            <div><label>Primary Button</label><input data-k="sec.hero.btnPrimary" value="${esc(s.hero.btnPrimary)}"></div>
            <div><label>Secondary Button</label><input data-k="sec.hero.btnSecondary" value="${esc(s.hero.btnSecondary)}"></div>
            <div><label>Stamp Top Number</label><input data-k="sec.hero.stampTop" value="${esc(s.hero.stampTop)}"></div>
            <div><label>Stamp Text</label><textarea rows="2" data-k="sec.hero.stampText">${esc(s.hero.stampText)}</textarea></div>
            <div><label>Bottom Left Meta</label><input data-k="sec.hero.metaLeft" value="${esc(s.hero.metaLeft)}"></div>
            <div><label>Bottom Right Meta</label><input data-k="sec.hero.metaRight" value="${esc(s.hero.metaRight)}"></div>
          </div>
          ${imgField("Hero Background Image", "sec.hero.bgImg", s.hero.bgImg, "hero")}
        </div>

        <div class="card">
          <h3>3D Supply Journey &amp; Marquee Strip</h3>
          <div class="row">
            <label class="chk"><input type="checkbox" data-chk="sec.story3d.enabled" ${s.story3d.enabled !== false ? "checked" : ""}>Show 3D Supply Journey Section</label>
            <label class="chk"><input type="checkbox" data-chk="sec.marquee.enabled" ${s.marquee.enabled !== false ? "checked" : ""}>Show Moving Marquee Bar</label>
          </div>
          <div class="g">
            <div><label>3D Section Eyebrow</label><input data-k="sec.story3d.eyebrow" value="${esc(s.story3d.eyebrow)}"></div>
            <div><label>3D Title + Highlight</label><input data-k="sec.story3d.title" value="${esc(s.story3d.title)}"></div>
          </div>
          <label>3D Highlight</label><input data-k="sec.story3d.highlight" value="${esc(s.story3d.highlight)}">
          <label>3D Description</label><textarea rows="2" data-k="sec.story3d.sub">${esc(s.story3d.sub)}</textarea>
          <label>Marquee Items (comma se alag karein)</label>
          <input data-k="marquee" value="${esc((s.marquee.items || []).join(", "))}">
        </div>

        <div class="card">
          <h3>Homepage Products Section &amp; About Section</h3>
          <label class="chk"><input type="checkbox" data-chk="sec.homeProducts.enabled" ${s.homeProducts.enabled !== false ? "checked" : ""}>Home page par Products &amp; Brands section dikhao</label>
          <div class="g">
            <div><label>Home Products Eyebrow</label><input data-k="sec.homeProducts.eyebrow" value="${esc(s.homeProducts.eyebrow)}"></div>
            <div><label>Home Products Heading</label><input data-k="sec.homeProducts.title" value="${esc(s.homeProducts.title)}"></div>
            <div><label>Home Products Highlight</label><input data-k="sec.homeProducts.highlight" value="${esc(s.homeProducts.highlight)}"></div>
            <div><label>Home Products Subtext</label><input data-k="sec.homeProducts.sub" value="${esc(s.homeProducts.sub)}"></div>
          </div>
          <hr style="border:0;border-top:1px solid rgba(203,213,225,.15);margin:14px 0">
          <label class="chk"><input type="checkbox" data-chk="sec.about.enabled" ${s.about.enabled !== false ? "checked" : ""}>Show About Section</label>
          <div class="g">
            <div><label>About Eyebrow</label><input data-k="sec.about.eyebrow" value="${esc(s.about.eyebrow)}"></div>
            <div><label>About Heading</label><input data-k="sec.about.title" value="${esc(s.about.title)}"></div>
            <div><label>About Highlight</label><input data-k="sec.about.highlight" value="${esc(s.about.highlight)}"></div>
            <div><label>About Button Text</label><input data-k="sec.about.btnText" value="${esc(s.about.btnText)}"></div>
          </div>
          <label>About Paragraph</label><textarea rows="3" data-k="sec.about.body">${esc(s.about.body)}</textarea>
          <div class="g">
            <div>${imgField("About Image", "sec.about.img", s.about.img, "about")}</div>
            <div><label>Image Caption Badge</label><input data-k="sec.about.caption" value="${esc(s.about.caption)}"></div>
          </div>
        </div>

        <div class="card">
          <h3>Bottom Call-To-Action (CTA) Banner</h3>
          <label class="chk"><input type="checkbox" data-chk="sec.cta.enabled" ${s.cta.enabled !== false ? "checked" : ""}>Show CTA Banner</label>
          <div class="g">
            <div><label>CTA Eyebrow</label><input data-k="sec.cta.eyebrow" value="${esc(s.cta.eyebrow)}"></div>
            <div><label>CTA Heading</label><input data-k="sec.cta.title" value="${esc(s.cta.title)}"></div>
            <div><label>CTA Highlight</label><input data-k="sec.cta.highlight" value="${esc(s.cta.highlight)}"></div>
            <div><label>Primary Button</label><input data-k="sec.cta.btnPrimary" value="${esc(s.cta.btnPrimary)}"></div>
            <div><label>Secondary Button</label><input data-k="sec.cta.btnSecondary" value="${esc(s.cta.btnSecondary)}"></div>
            <div><label>WhatsApp Button</label><input data-k="sec.cta.btnWhatsapp" value="${esc(s.cta.btnWhatsapp)}"></div>
          </div>
          <label>CTA Description</label><textarea rows="2" data-k="sec.cta.sub">${esc(s.cta.sub)}</textarea>
          ${imgField("CTA Background Image", "sec.cta.bgImg", s.cta.bgImg, "cta")}
        </div>
        ${saveBar()}`;
    }

    if (S.tab === "why") {
      const wp = S.sec.whyPage || {};
      return `
        <h2>Why SHRIPRO &amp; Process Steps</h2>
        <div class="card">
          <h3>Section Headings</h3>
          <div class="g3">
            <div><label>Why Eyebrow</label><input data-k="sec.whyPage.whyEyebrow" value="${esc(wp.whyEyebrow)}"></div>
            <div><label>Why Title</label><input data-k="sec.whyPage.whyTitle" value="${esc(wp.whyTitle)}"></div>
            <div><label>Why Highlight</label><input data-k="sec.whyPage.whyHighlight" value="${esc(wp.whyHighlight)}"></div>
            <div><label>Process Eyebrow</label><input data-k="sec.whyPage.procEyebrow" value="${esc(wp.procEyebrow)}"></div>
            <div><label>Process Title</label><input data-k="sec.whyPage.procTitle" value="${esc(wp.procTitle)}"></div>
            <div><label>Process Highlight</label><input data-k="sec.whyPage.procHighlight" value="${esc(wp.procHighlight)}"></div>
          </div>
        </div>
        <h3>Advantages Cards</h3>
        ${S.why.map((w, i) => `
          <div class="card">
            <div class="g">
              <div><label>Number</label><input data-k="why.${i}.num" value="${esc(w.num)}"></div>
              <div><label>Title</label><input data-k="why.${i}.title" value="${esc(w.title)}"></div>
            </div>
            <label>Description</label><textarea rows="2" data-k="why.${i}.desc">${esc(w.desc)}</textarea>
            <button class="b d sm" data-act="wdel" data-i="${i}">Remove</button>
          </div>`).join("")}
        <button class="b" data-act="wadd">+ Add Advantage Card</button>

        <h3 style="margin-top:24px">How We Work (Process Steps)</h3>
        ${S.proc.map((st, i) => `
          <div class="card">
            <div class="g">
              <div><label>Step #</label><input data-k="proc.${i}.num" value="${esc(st.num)}"></div>
              <div><label>Step Title</label><input data-k="proc.${i}.title" value="${esc(st.title)}"></div>
            </div>
            <label>Description</label><textarea rows="2" data-k="proc.${i}.desc">${esc(st.desc)}</textarea>
            <button class="b d sm" data-act="prdel" data-i="${i}">Remove</button>
          </div>`).join("")}
        <button class="b" data-act="pradd">+ Add Process Step</button>
        ${saveBar()}`;
    }

    if (S.tab === "gal") {
      const gp = S.sec.galleryPage || {};
      return `
        <h2>Applications Gallery</h2>
        <div class="card">
          <label class="chk"><input type="checkbox" data-chk="sec.galleryPage.enabled" ${gp.enabled !== false ? "checked" : ""}>Show Gallery Section on Home Page</label>
          <div class="g3">
            <div><label>Eyebrow</label><input data-k="sec.galleryPage.eyebrow" value="${esc(gp.eyebrow)}"></div>
            <div><label>Heading</label><input data-k="sec.galleryPage.title" value="${esc(gp.title)}"></div>
            <div><label>Highlight</label><input data-k="sec.galleryPage.highlight" value="${esc(gp.highlight)}"></div>
          </div>
          <label>Bottom Note</label><input data-k="sec.galleryPage.note" value="${esc(gp.note)}">
        </div>
        ${S.gal.map((g, i) => `
          <div class="card">
            <div class="row" style="align-items:flex-start;flex-wrap:nowrap">
              ${g.img ? `<img class="pimg" src="${esc(g.img)}" alt="">` : '<div class="pimg"></div>'}
              <div style="flex:1;min-width:0">
                <label>Caption</label><input data-k="g.${i}.cap" value="${esc(g.cap)}">
                ${imgField("Image URL", `g.${i}.img`, g.img, "gal", i)}
              </div>
            </div>
            <div class="row">
              <button class="b sm" data-act="gup" data-i="${i}">↑</button>
              <button class="b sm" data-act="gdn" data-i="${i}">↓</button>
              <button class="b d sm" data-act="gdel" data-i="${i}">Remove</button>
            </div>
          </div>`).join("")}
        <button class="b" data-act="gadd">+ Add Gallery Photo</button>
        ${saveBar()}`;
    }

    if (S.tab === "set") {
      const ft = S.sec.footer || {}, cp = S.sec.contactPage || {}, soc = S.cfg.social || {};
      return `
        <h2>Contact Details, Social Links &amp; Footer</h2>
        <div class="card">
          <h3>Contact Information</h3>
          <label class="chk"><input type="checkbox" data-chk="cfg.showWhatsappFloat" ${S.cfg.showWhatsappFloat !== false ? "checked" : ""}>Floating WhatsApp Button dikhao (Bottom Right)</label>
          <div class="g">
            <div><label>Phone</label><input data-k="cfg.phone" value="${esc(S.cfg.phone)}" placeholder="+91 98XXXXXXXX"></div>
            <div><label>WhatsApp Number (Country code ke sath)</label><input data-k="cfg.whatsapp" value="${esc(S.cfg.whatsapp)}" placeholder="919800000000"></div>
            <div><label>Email</label><input data-k="cfg.email" value="${esc(S.cfg.email)}"></div>
            <div><label>Business Hours</label><input data-k="cfg.hours" value="${esc(S.cfg.hours)}" placeholder="Mon–Sat: 9:00 AM – 7:00 PM"></div>
          </div>
          <label>Business Address</label><textarea rows="2" data-k="cfg.address">${esc(S.cfg.address)}</textarea>
        </div>

        <div class="card">
          <h3>Social Media &amp; Maps Links</h3>
          <div class="g">
            <div><label>Instagram URL</label><input data-k="soc.instagram" value="${esc(soc.instagram)}" placeholder="https://instagram.com/..."></div>
            <div><label>Facebook URL</label><input data-k="soc.facebook" value="${esc(soc.facebook)}" placeholder="https://facebook.com/..."></div>
            <div><label>LinkedIn URL</label><input data-k="soc.linkedin" value="${esc(soc.linkedin)}" placeholder="https://linkedin.com/..."></div>
            <div><label>YouTube URL</label><input data-k="soc.youtube" value="${esc(soc.youtube)}" placeholder="https://youtube.com/..."></div>
          </div>
          <label>Google Maps Link</label><input data-k="soc.maps" value="${esc(soc.maps)}" placeholder="https://maps.google.com/...">
        </div>

        <div class="card">
          <h3>Contact Page &amp; Footer Text</h3>
          <div class="g">
            <div><label>Contact Page Title</label><input data-k="sec.contactPage.title" value="${esc(cp.title)}"></div>
            <div><label>Contact Page Highlight</label><input data-k="sec.contactPage.highlight" value="${esc(cp.highlight)}"></div>
            <div><label>Enquiry Form Title</label><input data-k="sec.contactPage.formTitle" value="${esc(cp.formTitle)}"></div>
            <div><label>Enquiry Form Note</label><input data-k="sec.contactPage.formSub" value="${esc(cp.formSub)}"></div>
          </div>
          <label>Footer Intro Paragraph</label><textarea rows="2" data-k="sec.footer.intro">${esc(ft.intro)}</textarea>
          <div class="g">
            <div><label>Copyright Text ({year} = current year)</label><input data-k="cfg.copyright" value="${esc(S.cfg.copyright)}" placeholder="© {year} SHRIPRO TRADERS. ALL RIGHTS RESERVED."></div>
            <div><label>Footer Right Tagline</label><input data-k="sec.footer.taglineRight" value="${esc(ft.taglineRight)}"></div>
          </div>
        </div>
        ${saveBar()}`;
    }

    return `
      <h2>Account, Backup &amp; Reset</h2>
      <p class="m">Logged in as <b>${esc(S.user)}</b></p>
      <div class="card" style="max-width:460px">
        <h3>Change Password</h3>
        <label>Purana Password</label><input type="password" id="po" autocomplete="current-password">
        <label>Naya Password (8+ characters)</label><input type="password" id="pn" autocomplete="new-password">
        <button class="b p" data-act="pw">Change Password</button>
      </div>
      <div class="card">
        <h3>Backup &amp; Restore</h3>
        <p class="m">Apni poori website settings, products, brands aur theme ka JSON backup download ya restore karein.</p>
        <div class="row">
          <button class="b" data-act="bexp">Download JSON Backup</button>
          <label class="b" style="margin:0;cursor:pointer">Restore from JSON<input type="file" accept=".json,application/json" hidden id="bimp"></label>
          <button class="b d" data-act="resetall">Reset Site to Defaults</button>
        </div>
      </div>
      <button class="b d" data-act="out">Logout</button>`;
  }

  function setPath(path, val) {
    const parts = path.split(".");
    if (parts[0] === "cfg") S.cfg[parts[1]] = parts[1] === "logoHeight" ? +val : val;
    else if (parts[0] === "soc") { S.cfg.social = S.cfg.social || {}; S.cfg.social[parts[1]] = val; }
    else if (parts[0] === "th") {
      S.theme[parts[1]] = (parts[1] === "fontSize" || parts[1] === "radius") ? +val : val;
      if (parts[1] !== "preset") S.theme.preset = "custom";
    }
    else if (parts[0] === "sec") { S.sec[parts[1]] = S.sec[parts[1]] || {}; S.sec[parts[1]][parts[2]] = val; }
    else if (parts[0] === "marquee") S.sec.marquee.items = val.split(",").map(x => x.trim()).filter(Boolean);
    else if (parts[0] === "p") S.prods[+parts[1]][parts[2]] = val;
    else if (parts[0] === "sub") S.prods[+parts[1]].subs[+parts[2]][parts[3]] = val;
    else if (parts[0] === "g") S.gal[+parts[1]][parts[2]] = val;
    else if (parts[0] === "why") S.why[+parts[1]][parts[2]] = val;
    else if (parts[0] === "proc") S.proc[+parts[1]][parts[2]] = val;
  }

  async function saveAll() {
    await api("save", {
      config: S.cfg,
      theme: S.theme,
      sections: S.sec,
      products: S.prods,
      gallery: S.gal,
      why: S.why,
      process: S.proc
    });
    if (window.ShriproSite && window.ShriproSite.reload) await window.ShriproSite.reload();
    toast("Saved ✓ — Website par sab live update ho gaya!");
  }

  function wire() {
    root.addEventListener("input", e => {
      if (e.target.id === "enqSearch") { S.enqSearch = e.target.value; render(); const el = $("#enqSearch"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } return; }
      const k = e.target.dataset.k;
      if (!k) return;
      setPath(k, e.target.value);
      if (e.target.type === "color" || e.target.type === "range" || (k.startsWith("th.") && e.target.tagName === "INPUT")) {
        if (e.target.type === "color") {
          const sibling = e.target.parentElement.querySelector('input:not([type="color"])');
          if (sibling) sibling.value = e.target.value;
        }
      }
    });

    root.addEventListener("change", async e => {
      const t = e.target;
      if (t.dataset.chk) { setPath(t.dataset.chk, t.checked); return; }
      if (t.dataset.k && (t.tagName === "SELECT" || t.type === "range")) { setPath(t.dataset.k, t.value); render(); return; }
      if (t.dataset.act === "filter") { S.enqFilter = t.value; render(); return; }
      if (t.dataset.act === "st") {
        try { await api("enq_update", { id: t.dataset.id, status: t.value }); S.enq.find(x => x.id === t.dataset.id).status = t.value; toast("Updated"); render(); }
        catch (x) { toast(x.message); }
        return;
      }
      if (t.id === "bimp" && t.files[0]) {
        try {
          const j = JSON.parse(await t.files[0].text());
          await api("save", j);
          await load();
          if (window.ShriproSite && window.ShriproSite.reload) await window.ShriproSite.reload();
          toast("Backup restored ✓");
        } catch (x) { toast("Invalid backup JSON: " + x.message); }
        return;
      }
      if (t.dataset.up && t.files.length) {
        const up = t.dataset.up, i = +t.dataset.i, j = +t.dataset.j;
        try {
          if (up === "prodmore") {
            S.prods[i].more = S.prods[i].more || [];
            for (const f of t.files) { const fd = new FormData(); fd.append("img", f); S.prods[i].more.push((await api("upload", fd)).url); }
          } else {
            const fd = new FormData(); fd.append("img", t.files[0]);
            const url = (await api("upload", fd)).url;
            if (up === "prod") S.prods[i].img = url;
            else if (up === "sub") S.prods[i].subs[j].img = url;
            else if (up === "gal") S.gal[i].img = url;
            else if (up === "logo") S.cfg.logo = url;
            else if (up === "favicon") S.cfg.favicon = url;
            else if (up === "hero") S.sec.hero.bgImg = url;
            else if (up === "about") S.sec.about.img = url;
            else if (up === "cta") S.sec.cta.bgImg = url;
          }
          render();
          toast("Uploaded ✓ — Ab 'Save All Changes' dabayein");
        } catch (x) { toast(x.message); render(); }
      }
    });

    root.addEventListener("click", async e => {
      const b = e.target.closest("[data-act]");
      if (!b || b.tagName === "SELECT") return;
      const a = b.dataset.act, i = +b.dataset.i, j = +b.dataset.j;

      if (a === "back") { e.preventDefault(); location.hash = ""; return; }
      if (a === "tab") { S.tab = b.dataset.v; render(); return; }
      if (a === "clrlogo") { S.cfg.logo = ""; render(); return; }
      if (a === "preset") {
        const p = (window.SHRIPRO_THEMES || {})[b.dataset.v];
        if (p) {
          S.theme = Object.assign({}, S.theme, { preset: b.dataset.v, mode: p.mode, bg: p.bg, bg2: p.bg2, panel: p.panel, ink: p.ink, muted: p.muted, accent: p.accent, accentInk: p.accentInk });
          render();
          toast("Theme preset applied — Save All Changes dabana na bhulein");
        }
        return;
      }

      if (a === "padd") { S.prods.push({ name: "", desc: "", img: "", more: [], visible: true, subs: [] }); S.openSubs[S.prods.length - 1] = true; render(); return; }
      if (a === "pdel" && confirm("Ye product aur iske saare brands hatane hain?")) { S.prods.splice(i, 1); render(); return; }
      if (a === "up" && i > 0) { [S.prods[i - 1], S.prods[i]] = [S.prods[i], S.prods[i - 1]]; render(); return; }
      if (a === "dn" && i < S.prods.length - 1) { [S.prods[i + 1], S.prods[i]] = [S.prods[i], S.prods[i + 1]]; render(); return; }
      if (a === "mdel") { S.prods[i].more.splice(j, 1); render(); return; }

      if (a === "tsubs") { S.openSubs[i] = !S.openSubs[i]; render(); return; }
      if (a === "sadd") { S.prods[i].subs = S.prods[i].subs || []; S.prods[i].subs.push({ name: "", spec: "", price: "", desc: "", img: "" }); S.openSubs[i] = true; render(); return; }
      if (a === "sdel" && confirm("Ye brand/sub-product hatana hai?")) { S.prods[i].subs.splice(j, 1); render(); return; }
      if (a === "sup" && j > 0) { const s = S.prods[i].subs; [s[j - 1], s[j]] = [s[j], s[j - 1]]; render(); return; }
      if (a === "sdn" && j < S.prods[i].subs.length - 1) { const s = S.prods[i].subs; [s[j + 1], s[j]] = [s[j], s[j + 1]]; render(); return; }

      if (a === "gadd") { S.gal.push({ img: "", cap: "" }); render(); return; }
      if (a === "gdel" && confirm("Ye photo hatani hai?")) { S.gal.splice(i, 1); render(); return; }
      if (a === "gup" && i > 0) { [S.gal[i - 1], S.gal[i]] = [S.gal[i], S.gal[i - 1]]; render(); return; }
      if (a === "gdn" && i < S.gal.length - 1) { [S.gal[i + 1], S.gal[i]] = [S.gal[i], S.gal[i + 1]]; render(); return; }

      if (a === "wadd") { S.why.push({ num: String(S.why.length + 1).padStart(2, "0"), title: "", desc: "" }); render(); return; }
      if (a === "wdel") { S.why.splice(i, 1); render(); return; }
      if (a === "pradd") { S.proc.push({ num: String(S.proc.length + 1).padStart(2, "0"), title: "", desc: "" }); render(); return; }
      if (a === "prdel") { S.proc.splice(i, 1); render(); return; }

      try {
        if (a === "save") await saveAll();
        if (a === "edel" && confirm("Ye enquiry delete karni hai?")) { await api("enq_del", { id: b.dataset.id }); S.enq = S.enq.filter(x => x.id !== b.dataset.id); render(); }
        if (a === "out") { await api("logout", {}); auth(false); }
        if (a === "pw") { await api("passwd", { old: $("#po").value, new: $("#pn").value }); $("#po").value = $("#pn").value = ""; toast("Password badal gaya ✓"); }
        if (a === "resetall" && confirm("Saari custom settings reset karke default website wapas laani hai?")) {
          await api("reset_all", {});
          await load();
          if (window.ShriproSite && window.ShriproSite.reload) await window.ShriproSite.reload();
          toast("Reset ho gaya ✓");
        }
        if (a === "bexp") {
          const data = { config: S.cfg, theme: S.theme, sections: S.sec, products: S.prods, gallery: S.gal, why: S.why, process: S.proc };
          const l = document.createElement("a");
          l.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
          l.download = "shripro-backup.json";
          l.click();
        }
        if (a === "csv") {
          const h = ["time", "status", "name", "phone", "email", "product", "subproduct", "quantity", "location", "message"];
          const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
          const c = "\ufeff" + h.join(",") + "\n" + S.enq.map(r => h.map(k => q(r[k])).join(",")).join("\n");
          const l = document.createElement("a");
          l.href = URL.createObjectURL(new Blob([c], { type: "text/csv" }));
          l.download = "enquiries.csv";
          l.click();
        }
      } catch (x) { toast(x.message); }
    });
  }

  open();
})();
