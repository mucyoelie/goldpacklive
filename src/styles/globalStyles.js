export function buildCSS(dark) {
  return `
    :root {
      --blue:      #1A56E8;
      --sky:       #4B8EF8;
      --gold:      #D4930A;
      --gilt:      #F5B52A;
      --glow:      rgba(26,86,232,0.38);
      --radius:    14px;
      --max-w:     1160px;
      --pad-x:     clamp(20px, 5vw, 80px);
      --section-y: 96px;

      --bg:        ${dark ? '#080F1E'                : '#F0F4FF'};
      --bg2:       ${dark ? '#0D1628'                : '#FFFFFF'};
      --bg3:       ${dark ? '#111E35'                : '#E4ECFF'};
      --card:      ${dark ? '#0F1C33'                : '#FFFFFF'};
      --card-bg:   ${dark ? 'rgba(15,28,51,0.88)'   : 'rgba(255,255,255,0.88)'};
      --border:    ${dark ? 'rgba(75,142,248,0.15)'  : 'rgba(26,86,232,0.15)'};
      --text:      ${dark ? '#EFF3FF'                : '#0A1628'};
      --muted:     ${dark ? '#7A93C8'                : '#5A6E99'};
      --nav-bg:    ${dark ? 'rgba(8,15,30,0.92)'    : 'rgba(240,244,255,0.94)'};
      --shadow:    ${dark ? '0 20px 60px rgba(0,0,0,0.60)' : '0 20px 60px rgba(26,86,232,0.14)'};
      --input-bg:  ${dark ? 'rgba(255,255,255,0.05)' : 'rgba(26,86,232,0.04)'};
      --overlay:   ${dark ? 'rgba(8,15,30,0.74)'    : 'rgba(8,15,30,0.58)'};
    }

    body {
      font-family: 'Instrument Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      transition: background 0.3s ease, color 0.3s ease;
      line-height: 1.6;
    }
    h1, h2, h3, h4, h5 {
      font-family: 'Bricolage Grotesque', sans-serif;
      line-height: 1.12;
    }

    /* Every section's inner content — consistent max-width & centering */
    .inner {
      max-width: var(--max-w);
      margin-left: auto;
      margin-right: auto;
      width: 100%;
    }

    .section    { padding: var(--section-y) var(--pad-x); }
    .section-sm { padding: 64px var(--pad-x); }

    /* Background-image sections */
    .bg-section {
      position: relative;
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      padding: var(--section-y) var(--pad-x);
    }
    .bg-overlay {
      position: absolute;
      inset: 0;
      background: var(--overlay);
      z-index: 0;
    }
    .bg-section .inner { position: relative; z-index: 1; }

    /* Text that lives on top of a bg image is always light */
    .on-img       { color: #EFF3FF !important; }
    .on-img-muted { color: rgba(239,243,255,0.72) !important; }
    .on-img .label,.on-img.label { color: var(--gilt) !important; }
    .on-img .page-title { color: #EFF3FF !important; }

    /* Typography */
    .label {
      display: inline-block;
      font-size: 11px; font-weight: 700;
      letter-spacing: 3px; text-transform: uppercase;
      color: var(--gold); margin-bottom: 14px;
    }
    .page-title {
      font-family: 'Bricolage Grotesque', sans-serif;
      font-size: clamp(26px, 4.5vw, 48px);
      font-weight: 800; margin-bottom: 18px; color: var(--text);
    }
    .subtitle { font-size: 16px; color: var(--muted); max-width: 560px; line-height: 1.8; }

    /* Buttons */
    .btn {
      display: inline-flex; align-items: center; gap: 9px;
      padding: 13px 28px; border-radius: 9px;
      font-family: 'Bricolage Grotesque', sans-serif;
      font-weight: 700; font-size: 14px; letter-spacing: 0.3px;
      cursor: pointer; border: none;
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      text-decoration: none;
    }
    .btn-primary { background: linear-gradient(135deg, var(--blue), var(--sky)); color: #fff; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 36px var(--glow); }
    .btn-gold { background: linear-gradient(135deg, var(--gold), var(--gilt)); color: #fff; }
    .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(212,147,10,0.38); }
    .btn-outline { background: transparent; border: 1.5px solid var(--border); color: var(--text); }
    .btn-outline:hover { border-color: var(--sky); color: var(--sky); }
    .btn-outline-light { background: transparent; border: 1.5px solid rgba(239,243,255,0.45); color: #EFF3FF; }
    .btn-outline-light:hover { border-color: #EFF3FF; background: rgba(255,255,255,0.10); }

    /* Cards */
    .card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: var(--radius);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .card:hover { border-color: var(--sky); transform: translateY(-4px); box-shadow: var(--shadow); }

    .card-glass {
      background: ${dark ? 'rgba(10,22,48,0.80)' : 'rgba(255,255,255,0.82)'};
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,0.13);
      border-radius: var(--radius);
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }
    .card-glass:hover { transform: translateY(-4px); box-shadow: 0 20px 56px rgba(0,0,0,0.40); }

    /* Grid */
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

    hr.divider { border: none; height: 1px; margin: 0; background: linear-gradient(90deg, transparent, var(--border), transparent); }

    /* Forms */
    .form-group { margin-bottom: 20px; }
    .form-label { display: block; font-size: 12px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
    .form-input { width: 100%; padding: 13px 16px; background: var(--input-bg); border: 1.5px solid var(--border); border-radius: 9px; color: var(--text); font-family: 'Instrument Sans', sans-serif; font-size: 15px; outline: none; transition: border-color 0.2s ease, box-shadow 0.2s ease; }
    .form-input:focus { border-color: var(--sky); box-shadow: 0 0 0 3px rgba(75,142,248,0.12); }
    .form-input::placeholder { color: var(--muted); }
    select.form-input option { background: var(--card); color: var(--text); }
    textarea.form-input { resize: vertical; min-height: 120px; }

    .badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; background: ${dark ? 'rgba(26,86,232,0.18)' : 'rgba(26,86,232,0.09)'}; border: 1px solid rgba(26,86,232,0.28); border-radius: 100px; font-size: 12px; font-weight: 600; color: var(--sky); }

    .page-enter { animation: fadeUp 0.35s ease both; }

    @keyframes fadeUp  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
    @keyframes pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.4)} }
    @keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }

    @media (max-width: 900px) { .grid-3{grid-template-columns:repeat(2,1fr)} .grid-4{grid-template-columns:repeat(2,1fr)} .grid-2{grid-template-columns:1fr} }
    @media (max-width: 580px) { .grid-3{grid-template-columns:1fr} .grid-4{grid-template-columns:1fr} .section{padding:72px var(--pad-x)} .bg-section{background-attachment:scroll} }
    @media (max-width: 860px) { .desktop-nav{display:none!important} .hamburger-btn{display:flex!important} }
    @media (max-width: 860px) { .footer-grid{grid-template-columns:1fr 1fr!important;gap:32px!important} }
    @media (max-width: 480px) { .footer-grid{grid-template-columns:1fr!important} }
    @media (max-width: 640px) { .service-inner{grid-template-columns:1fr!important} }
  `;
}
