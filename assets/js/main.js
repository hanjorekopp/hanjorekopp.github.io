/* =========================================================
   Seitenlogik – hier muss normalerweise nichts geändert werden.
   Inhalte stehen in daten.js.
   ========================================================= */

(function(){
  "use strict";

  function esc(s){
    return String(s).replace(/[&<>"']/g, c => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    }[c]));
  }

  function initials(name){
    return name
      .replace(/[\[\]]/g, "")
      .split(/\s+/)
      .filter(w => w && !/^(feat\.?|und|and|&)$/i.test(w))
      .slice(0, 2)
      .map(w => w[0])
      .join("")
      .toUpperCase();
  }

  // Fotos nach Namen wiederverwenden (z. B. im Rückblick)
  const fotoByName = {};
  [].concat(typeof MODERATION !== "undefined" ? MODERATION : [], typeof LINEUP !== "undefined" ? LINEUP : [])
    .forEach(p => { if(p.foto) fotoByName[p.name.toLowerCase()] = p.foto; });

  function renderPeople(targetId, people){
    const el = document.getElementById(targetId);
    if(!el || !people) return;
    people = people.map(p => p.foto ? p : Object.assign({}, p, { foto: fotoByName[p.name.toLowerCase()] }));
    el.innerHTML = people.map(p => `
      <div class="person-card">
        <div class="avatar">${
          p.foto
            ? `<img src="${esc(p.foto)}" alt="${esc(p.name)}" loading="lazy">`
            : esc(initials(p.name))
        }</div>
        <div class="person-name">${esc(p.name)}</div>
        ${p.rolle ? `<div class="person-role">${esc(p.rolle)}</div>` : ""}
      </div>`).join("");
  }

  const cameraIcon = `
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/>
      <circle cx="12" cy="13" r="3.4"/>
    </svg>`;

  function renderGallery(targetId, fotos){
    const el = document.getElementById(targetId);
    if(!el) return;
    // Ohne Fotos wird der ganze Galerie-Bereich ausgeblendet
    if(!fotos || !fotos.length){
      const sec = el.closest("section");
      if(sec) sec.hidden = true;
      return;
    }
    el.innerHTML = fotos.map((f, i) => `
      <button type="button" class="photo-tile has-img" data-index="${i}" aria-label="${esc(f.text || "Foto")} vergrößern">
        <img src="${esc(f.datei)}" alt="${esc(f.text || "Foto vom Event")}" loading="lazy">
      </button>`).join("");
    initLightbox(el, fotos);
  }

  // ---------- Vergrößerte Fotoansicht ----------
  function initLightbox(grid, fotos){
    const box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.innerHTML = `
      <button type="button" class="lb-close" aria-label="Schließen">&times;</button>
      <button type="button" class="lb-prev" aria-label="Vorheriges Foto">&#8249;</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button type="button" class="lb-next" aria-label="Nächstes Foto">&#8250;</button>`;
    document.body.appendChild(box);
    const img = box.querySelector("img"), cap = box.querySelector("figcaption");
    let cur = 0;
    function show(i){
      cur = (i + fotos.length) % fotos.length;
      img.src = fotos[cur].datei;
      img.alt = fotos[cur].text || "";
      cap.textContent = fotos[cur].text || "";
    }
    function open(i){ show(i); box.hidden = false; document.body.style.overflow = "hidden"; }
    function close(){ box.hidden = true; document.body.style.overflow = ""; }
    grid.addEventListener("click", e => {
      const t = e.target.closest("[data-index]");
      if(t) open(parseInt(t.dataset.index, 10));
    });
    box.querySelector(".lb-close").onclick = close;
    box.querySelector(".lb-prev").onclick = () => show(cur - 1);
    box.querySelector(".lb-next").onclick = () => show(cur + 1);
    box.addEventListener("click", e => { if(e.target === box) close(); });
    document.addEventListener("keydown", e => {
      if(box.hidden) return;
      if(e.key === "Escape") close();
      if(e.key === "ArrowLeft") show(cur - 1);
      if(e.key === "ArrowRight") show(cur + 1);
    });
  }

  // Texte mit data-event="feld" automatisch aus EVENT befüllen
  function fillEventFields(){
    if(typeof EVENT === "undefined") return;
    document.querySelectorAll("[data-event]").forEach(el => {
      const v = EVENT[el.dataset.event];
      if(v) el.textContent = v;
    });
    document.querySelectorAll("[data-mailto]").forEach(el => {
      el.href = "mailto:" + EVENT.kontaktEmail;
      if(!("keepText" in el.dataset)) el.textContent = EVENT.kontaktEmail;
    });
    document.querySelectorAll("[data-social]").forEach(el => {
      const url = EVENT[el.dataset.social];
      if(url){ el.href = url; } else { el.remove(); }
    });
  }

  function renderPartner(){
    const el = document.getElementById("partner-list");
    if(!el || typeof PARTNER === "undefined") return;
    el.innerHTML = PARTNER.map(p => {
      const item = typeof p === "string" ? { name: p } : p;
      const inner = item.logo
        ? `<img src="${esc(item.logo)}" alt="${esc(item.name)}" loading="lazy">`
        : esc(item.name);
      const cls = "partner" + (item.logo ? " logo" : "");
      return item.link
        ? `<a class="${cls}" href="${esc(item.link)}" target="_blank" rel="noopener" aria-label="${esc(item.name)} – zur Website">${inner}</a>`
        : `<div class="${cls}">${inner}</div>`;
    }).join("");
  }

  function renderStars(){
    const field = document.getElementById("starfield");
    if(!field) return;
    const count = window.innerWidth < 600 ? 60 : 110;
    const frag = document.createDocumentFragment();
    for(let i = 0; i < count; i++){
      const s = document.createElement("div");
      s.className = "star";
      const size = Math.random() * 2 + 1;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "vw";
      s.style.top = Math.random() * 100 + "vh";
      s.style.animationDelay = (Math.random() * 4) + "s";
      frag.appendChild(s);
    }
    field.appendChild(frag);
  }

  // ---------- Ticketformular ----------
  function initTicketForm(){
    const form = document.getElementById("ticket-form");
    if(!form) return;
    const status = document.getElementById("form-status");

    form.querySelectorAll(".stepper button").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.target);
        const next = Math.max(0, parseInt(target.value || "0", 10) + parseInt(btn.dataset.step, 10));
        target.value = next;
      });
    });

    function setInvalid(id, invalid){
      document.getElementById(id).classList.toggle("invalid", invalid);
    }
    function showStatus(type, text){
      status.textContent = text;
      status.className = "form-status show " + type;
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.querySelector("#full-name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const seated = parseInt(form.querySelector("#seated").value || "0", 10);
      const standing = parseInt(form.querySelector("#standing").value || "0", 10);
      const message = form.querySelector("#message").value.trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const ticketsOk = (seated + standing) > 0;

      setInvalid("field-name", !name);
      setInvalid("field-email", !emailOk);
      setInvalid("field-tickets", !ticketsOk);

      if(!name || !emailOk || !ticketsOk){
        showStatus("error", "Bitte prüfe die markierten Felder.");
        return;
      }

      const body = [
        "Name: " + name,
        "E-Mail: " + email,
        "Sitzplatz-Tickets: " + seated,
        "Stehplatz-Tickets: " + standing,
        "Nachricht: " + (message || "-")
      ].join("\n");

      const to = EVENT.kontaktEmail;
      const subject = "Ticketanfrage von " + name;
      const enc = encodeURIComponent;
      status.className = "form-status";
      showSendOptions({
        to, subject, body,
        mailto: "mailto:" + to + "?subject=" + enc(subject) + "&body=" + enc(body),
        gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(to) + "&su=" + enc(subject) + "&body=" + enc(body),
        outlook: "https://outlook.live.com/mail/0/deeplink/compose?to=" + enc(to) + "&subject=" + enc(subject) + "&body=" + enc(body)
      });
    });

    // Auswahl, mit welchem E-Mail-Programm gesendet wird
    function showSendOptions(m){
      let box = document.getElementById("send-options");
      if(!box){
        box = document.createElement("div");
        box.id = "send-options";
        box.className = "send-options";
        form.after(box);
      }
      box.innerHTML = `
        <h2>Fast geschafft!</h2>
        <p>Wähle aus, womit du deine Ticketanfrage senden möchtest. Die Nachricht ist schon fertig ausgefüllt &ndash; du musst sie nur noch abschicken.</p>
        <div class="send-buttons">
          <a class="btn-primary" href="${esc(m.mailto)}">E-Mail-App auf diesem Gerät</a>
          <a class="btn-secondary" href="${esc(m.gmail)}" target="_blank" rel="noopener">Gmail</a>
          <a class="btn-secondary" href="${esc(m.outlook)}" target="_blank" rel="noopener">Outlook.com</a>
        </div>
        <div class="copy-block">
          <p class="copy-title">Anderes E-Mail-Programm (z.&nbsp;B. WEB.DE, GMX, T&#8209;Online)?</p>
          <p>Kopiere die Nachricht und schicke sie an <strong>${esc(m.to)}</strong>:</p>
          <pre class="copy-text">${esc("Betreff: " + m.subject + "\n\n" + m.body)}</pre>
          <div class="send-buttons">
            <button type="button" class="btn-secondary" data-copy="address">Adresse kopieren</button>
            <button type="button" class="btn-secondary" data-copy="text">Nachricht kopieren</button>
          </div>
          <p class="copy-feedback" role="status"></p>
        </div>`;
      const fb = box.querySelector(".copy-feedback");
      box.querySelectorAll("[data-copy]").forEach(btn => {
        btn.addEventListener("click", () => {
          const txt = btn.dataset.copy === "address" ? m.to : "Betreff: " + m.subject + "\n\n" + m.body;
          copyText(txt).then(ok => {
            fb.textContent = ok
              ? (btn.dataset.copy === "address" ? "Adresse kopiert!" : "Nachricht kopiert – jetzt in deinem E-Mail-Programm einfügen.")
              : "Kopieren hat nicht geklappt – bitte den Text oben markieren und kopieren.";
          });
        });
      });
      box.scrollIntoView({behavior:"smooth", block:"start"});
    }

    function copyText(txt){
      if(navigator.clipboard && window.isSecureContext){
        return navigator.clipboard.writeText(txt).then(() => true, () => fallback());
      }
      return Promise.resolve(fallback());
      function fallback(){
        try{
          const ta = document.createElement("textarea");
          ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          const ok = document.execCommand("copy");
          ta.remove(); return ok;
        }catch(e){ return false; }
      }
    }
  }

  // ---------- Start ----------
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  fillEventFields();
  renderPartner();
  if(typeof MODERATION !== "undefined") renderPeople("hosts-grid", MODERATION);
  if(typeof LINEUP !== "undefined") renderPeople("lineup-grid", LINEUP);
  if(typeof RUECKBLICK !== "undefined"){
    renderPeople("rb-hosts-grid", RUECKBLICK.moderation);
    renderPeople("rb-lineup-grid", RUECKBLICK.lineup);
    renderGallery("gallery-grid", RUECKBLICK.fotos);
  }
  renderStars();
  initTicketForm();
})();
