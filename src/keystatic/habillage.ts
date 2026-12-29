// src/keystatic/habillage.ts - l'habillage des formulaires de Keystatic. Retirer son import de keystatic.config.ts revient à l'interface d'origine.
if (typeof document !== "undefined" && !document.getElementById("rf-ks")) {
  const s = document.createElement("style");
  s.id = "rf-ks";
  s.textContent = `
  main form [data-scrollable] > div > div { display: flex !important; flex-direction: column; gap: 18px !important; max-width: 860px; margin-inline: auto; counter-reset: champ; padding-block: 12px 80px; }
  main form [data-scrollable] > div > div > * { counter-increment: champ; position: relative; box-sizing: border-box; width: 100%; padding: 22px 24px 24px 72px; border-radius: 22px; background: rgba(120,120,255,.09); border: 1px solid rgba(130,130,255,.25); transition: border-color .2s, box-shadow .2s, transform .2s; }
  main form [data-scrollable] > div > div > *::before { content: counter(champ); position: absolute; left: 20px; top: 20px; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: #1701ac; color: #fff; font-weight: 700; font-size: 14px; }
  main form [data-scrollable] > div > div > *:nth-child(3n+2)::before { background: #ff3325; }
  main form [data-scrollable] > div > div > *:focus-within { border-color: #ff3325; box-shadow: 0 10px 30px rgba(255,51,37,.18); transform: translateY(-2px); }
  main form [data-scrollable] > div > div > *:focus-within::before { content: "✎"; background: #ff3325; }
  main form label, main form legend { font-size: 17px !important; font-weight: 700 !important; }
  main form [id$="description"], main form [slot="description"] { font-size: 12px !important; opacity: .6; }
  main form input:not([type=checkbox]):not([type=radio]) { min-height: 48px; font-size: 16px !important; }
  main form textarea { font-size: 16px !important; line-height: 1.6 !important; }
  main form div:has(> input:not([type=checkbox]):not([type=radio])), main form div:has(> textarea) { border-radius: 14px; }
  main form input, main form textarea { border-radius: 14px !important; }
  button[type=submit][form$="form"] { background: #ff3325 !important; border-color: #ff3325 !important; color: #fff !important; border-radius: 999px !important; padding-inline: 28px !important; min-height: 42px; font-weight: 700; }
  button[type=submit][form$="form"] * { color: #fff !important; }
  nav a[aria-current=page] { background: #1701ac !important; color: #fff !important; border-radius: 999px; }
  nav a[aria-current=page] * { color: #fff !important; }
  `;
  document.head.append(s);
}
