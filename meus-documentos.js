/*!
 * Meus Documentos — Widget GTM (vanilla JS, Shadow DOM)
 * Uso: <script src="meus-documentos.js"></script>
 *      <script>MeusDocumentos.mount('#alvo')</script>  // ou sem args -> document.body
 */
(function (global) {
  'use strict';

  // ---------- Dados estáticos ----------
  var COUNTRIES = [
    { code: 'BR', name: 'Brasil',         flag: '🇧🇷' },
    { code: 'US', name: 'Estados Unidos', flag: '🇺🇸' },
    { code: 'PT', name: 'Portugal',       flag: '🇵🇹' },
    { code: 'AR', name: 'Argentina',      flag: '🇦🇷' },
    { code: 'ES', name: 'Espanha',        flag: '🇪🇸' },
    { code: 'FR', name: 'França',         flag: '🇫🇷' },
    { code: 'IT', name: 'Itália',         flag: '🇮🇹' },
    { code: 'GB', name: 'Reino Unido',    flag: '🇬🇧' },
    { code: 'DE', name: 'Alemanha',       flag: '🇩🇪' },
    { code: 'JP', name: 'Japão',          flag: '🇯🇵' },
    { code: 'CA', name: 'Canadá',         flag: '🇨🇦' },
    { code: 'MX', name: 'México',         flag: '🇲🇽' },
    { code: 'CL', name: 'Chile',          flag: '🇨🇱' },
    { code: 'CO', name: 'Colômbia',       flag: '🇨🇴' },
    { code: 'UY', name: 'Uruguai',        flag: '🇺🇾' },
  ];

  var DOC_TYPES = [
    'Passaporte', 'Carteira de Identidade (RG)', 'CNH', 'Visto',
    'Cartão de Residência / Green Card', 'Cédula de Identidade', 'Outros'
  ];

  var AIRLINES = [
    'LATAM', 'GOL', 'Azul', 'American Airlines', 'Delta', 'United',
    'Air France', 'KLM', 'Lufthansa', 'Iberia', 'TAP', 'Avianca',
    'Emirates', 'Qatar Airways', 'British Airways'
  ];

  // ---------- Ícones SVG ----------
  var ICON = {
    plus:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    edit:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
    eye:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a19.77 19.77 0 0 1 4.22-5.31"/><path d="M22.54 12.88A19.86 19.86 0 0 0 23 12s-4-8-11-8a10.94 10.94 0 0 0-2 .18"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    plane:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/></svg>',
    doc:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>',
    passport:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v17l-4-2-4 2-4-2-5 2Z"/><circle cx="11.5" cy="10" r="3.5"/></svg>',
    id:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><line x1="14" y1="10" x2="19" y2="10"/><line x1="14" y1="14" x2="17" y2="14"/></svg>',
    car:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M3 13l2-5a2 2 0 0 1 2-1.4h10a2 2 0 0 1 2 1.4l2 5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
    visa:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    close:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    folder:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
    miles:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><path d="M9 12h6"/></svg>',
    check:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  };

  function iconForDoc(type) {
    if (!type) return ICON.doc;
    var t = type.toLowerCase();
    if (t.indexOf('passa') === 0) return ICON.passport;
    if (t.indexOf('cnh') === 0)   return ICON.car;
    if (t.indexOf('visto') === 0) return ICON.visa;
    if (t.indexOf('carteira') === 0 || t.indexOf('cédula') === 0) return ICON.id;
    return ICON.doc;
  }

  // ---------- Utils ----------
  function uid() { return 'id_' + Math.random().toString(36).slice(2, 10); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function maskTail(value) {
    var s = String(value || '');
    if (s.length <= 4) return '•••• ' + s;
    return '•••• ' + s.slice(-4);
  }
  function fmtDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    return p[2] + '/' + p[1] + '/' + p[0];
  }
  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function validityState(iso) {
    if (!iso) return null;
    var diff = Math.floor((new Date(iso).getTime() - Date.now()) / 86400000);
    if (diff < 0)  return { key: 'expired',  label: 'vencido' };
    if (diff <= 30) return { key: 'soon',    label: 'vence em breve' };
    return { key: 'valid', label: 'válido' };
  }
  function findCountry(code) {
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].code === code) return COUNTRIES[i];
    return null;
  }

  // ---------- CSS (escopado por shadow DOM) ----------
  var CSS = `
    :host, * { box-sizing: border-box; }
    :host {
      --primary: #0F8FF5; --primary-dark: #0A6FCB;
      --text: #1F2A37; --text-2: #6B7280; --text-3: #9CA3AF;
      --bg: #F4F6F8; --card: #FFFFFF; --border: #E5E7EB; --border-strong: #CBD5E1;
      --green: #16A34A; --green-bg: #DCFCE7;
      --amber: #B45309; --amber-bg: #FEF3C7;
      --red: #DC2626;   --red-bg: #FEE2E2;
      font-family: 'Inter', 'Nunito Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      color: var(--text);
      display: block;
      width: 100%;
    }
    .wrap { background: var(--bg); padding: 24px; border-radius: 12px; }
    @media (min-width: 992px) { .wrap { padding: 32px; } }

    .section + .section { margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border); }
    .sec-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; gap: 12px; }
    .sec-title { font-size: 20px; font-weight: 700; color: var(--text); margin: 0; }
    .sec-sub { font-size: 13px; color: var(--text-2); margin: 2px 0 0; }

    /* Buttons */
    .btn { display: inline-flex; align-items: center; gap: 8px; border: 1px solid transparent;
      border-radius: 999px; padding: 10px 18px; font-size: 14px; font-weight: 600;
      cursor: pointer; transition: background .15s ease, color .15s ease, border-color .15s ease, box-shadow .15s ease; }
    .btn svg { width: 16px; height: 16px; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-dark); }
    .btn-ghost { background: transparent; color: var(--primary); border-color: rgba(15,143,245,.25); }
    .btn-ghost:hover { background: rgba(15,143,245,.08); border-color: var(--primary); }
    .btn-secondary { background: #fff; color: var(--text); border-color: var(--border); }
    .btn-secondary:hover { border-color: var(--border-strong); }
    .btn-danger { background: var(--red); color: #fff; }
    .btn-danger:hover { background: #B91C1C; }

    /* Cards list */
    .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px;
      box-shadow: 0 1px 2px rgba(0,0,0,.03); display: flex; gap: 12px; align-items: flex-start;
      transition: box-shadow .2s ease, transform .2s ease; }
    .card:hover { box-shadow: 0 4px 20px rgba(0,0,0,.06); transform: translateY(-1px); }
    .card-icon { flex: 0 0 40px; height: 40px; border-radius: 10px; background: rgba(15,143,245,.10);
      color: var(--primary); display: grid; place-items: center; }
    .card-icon svg { width: 22px; height: 22px; }
    .card-body { flex: 1; min-width: 0; }
    .card-title { font-size: 15px; font-weight: 600; color: var(--text); margin: 0 0 2px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .card-meta { font-size: 13px; color: var(--text-2); display: flex; flex-wrap: wrap; gap: 4px 10px;
      align-items: center; }
    .card-meta .num { font-variant-numeric: tabular-nums; letter-spacing: .04em; color: var(--text); }
    .card-actions { display: flex; align-items: center; gap: 4px; }
    .icon-btn { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 8px;
      border: 1px solid transparent; background: transparent; color: var(--text-2); cursor: pointer;
      transition: background .15s, color .15s, border-color .15s; }
    .icon-btn svg { width: 16px; height: 16px; }
    .icon-btn:hover { background: #F3F4F6; color: var(--text); }
    .icon-btn.danger:hover { background: var(--red-bg); color: var(--red); }

    .badge { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600;
      padding: 3px 8px; border-radius: 999px; text-transform: lowercase; letter-spacing: .02em; }
    .badge.valid   { background: var(--green-bg); color: var(--green); }
    .badge.soon    { background: var(--amber-bg); color: var(--amber); }
    .badge.expired { background: var(--red-bg);   color: var(--red); }

    /* Inline confirm */
    .confirm { background: #FFF7ED; border: 1px solid #FED7AA; border-radius: 12px;
      padding: 12px 16px; display: flex; gap: 12px; align-items: center; justify-content: space-between; }
    .confirm-text { font-size: 13px; color: #9A3412; }

    /* Empty state */
    .empty { background: var(--card); border: 1px dashed var(--border); border-radius: 12px;
      padding: 32px 16px; text-align: center; color: var(--text-2); }
    .empty-icon { width: 48px; height: 48px; margin: 0 auto 12px; border-radius: 12px;
      background: rgba(15,143,245,.08); color: var(--primary); display: grid; place-items: center; }
    .empty-icon svg { width: 26px; height: 26px; }
    .empty-text { font-size: 14px; }

    /* Skeleton */
    .sk { background: linear-gradient(90deg, #EEF2F6 0%, #F8FAFC 50%, #EEF2F6 100%);
      background-size: 200% 100%; animation: sk 1.2s infinite; border-radius: 8px; }
    @keyframes sk { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
    .sk-card { height: 76px; }

    /* Modal */
    .backdrop { position: fixed; inset: 0; background: rgba(15,42,55,.45); z-index: 9999;
      display: grid; place-items: center; padding: 16px; animation: fade .15s ease; }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
    .modal { background: #fff; border-radius: 16px; width: 100%; max-width: 560px;
      max-height: calc(100vh - 32px); overflow: hidden; display: flex; flex-direction: column;
      box-shadow: 0 24px 60px rgba(0,0,0,.25); animation: pop .18s ease; }
    @keyframes pop { from { transform: translateY(8px) scale(.98); opacity: 0; } to { transform: none; opacity: 1; } }
    .modal-head { padding: 20px 24px 0; }
    .modal-title { font-size: 18px; font-weight: 700; margin: 0; color: var(--text); }
    .modal-tabs { display: flex; gap: 4px; margin-top: 16px; border-bottom: 1px solid var(--border); }
    .tab { background: transparent; border: 0; padding: 12px 4px; margin-right: 16px; cursor: pointer;
      font-size: 14px; font-weight: 600; color: var(--text-2); border-bottom: 2px solid transparent;
      transition: color .2s, border-color .2s; }
    .tab.active { color: var(--primary); border-bottom-color: var(--primary); }
    .modal-body { padding: 20px 24px; overflow-y: auto; }
    .modal-foot { padding: 16px 24px; border-top: 1px solid var(--border); display: flex;
      justify-content: flex-end; gap: 8px; background: #fff; }

    .field { margin-bottom: 14px; }
    .field label { display: block; font-size: 13px; font-weight: 500; color: var(--text-2); margin-bottom: 6px; }
    .req { color: var(--red); margin-left: 2px; }
    .input, .select {
      width: 100%; height: 44px; padding: 0 12px; border: 1px solid var(--border);
      border-radius: 8px; font-size: 14px; color: var(--text); background: #fff;
      transition: border-color .15s, box-shadow .15s; font-family: inherit;
    }
    .input:hover, .select:hover { border-color: var(--border-strong); }
    .input:focus, .select:focus { outline: none; border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(15,143,245,.15); }
    .input.error, .select.error { border-color: var(--red); }
    .hint { font-size: 12px; color: var(--text-3); margin-top: 4px; }
    .err  { font-size: 12px; color: var(--red); margin-top: 4px; }

    /* Toast */
    .toast-wrap { position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
      z-index: 10000; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
    .toast { background: #fff; border: 1px solid var(--border); border-left: 4px solid var(--primary);
      box-shadow: 0 8px 24px rgba(0,0,0,.12); border-radius: 10px; padding: 12px 16px;
      font-size: 14px; color: var(--text); min-width: 240px; max-width: 360px;
      animation: slide .2s ease; }
    .toast.success { border-left-color: var(--green); }
    .toast.error   { border-left-color: var(--red); }
    @keyframes slide { from { transform: translateY(-8px); opacity: 0; } to { transform: none; opacity: 1; } }
  `;

  // ---------- Componente principal ----------
  function MeusDocumentosWidget(host) {
    this.host = host;
    this.shadow = host.attachShadow({ mode: 'open' });
    this.state = {
      loading: true,
      docs: [],
      miles: [],
      revealed: {}, // miles id -> bool
      confirming: null, // {type, id}
      modal: null, // {tab:'doc'|'miles', editing?:{...}}
    };
    var style = document.createElement('style');
    style.textContent = CSS;
    this.shadow.appendChild(style);
    this.root = document.createElement('div');
    this.root.className = 'wrap';
    this.shadow.appendChild(this.root);
    this.toastHost = document.createElement('div');
    this.toastHost.className = 'toast-wrap';
    this.shadow.appendChild(this.toastHost);
    this.modalHost = document.createElement('div');
    this.shadow.appendChild(this.modalHost);

    this.render();
    this._loadMock();
  }

  MeusDocumentosWidget.prototype._loadMock = function () {
    var self = this;
    setTimeout(function () {
      self.state.loading = false;
      self.state.docs = [
        { id: uid(), type: 'Passaporte', country: 'BR', fullName: 'Matheus Silva',
          number: 'YA1234567', expiry: '2027-08-15' },
        { id: uid(), type: 'CNH', country: 'BR', fullName: 'Matheus Silva',
          number: '04212345600', expiry: todayISO().replace(/^\d{4}/, String(new Date().getFullYear())) },
        { id: uid(), type: 'Visto', country: 'US', fullName: 'Matheus Silva',
          number: 'B1B2-998877', expiry: '2026-05-20' },
      ];
      // tweak the second one to "vence em breve" (~10 dias)
      var d10 = new Date(); d10.setDate(d10.getDate() + 10);
      self.state.docs[1].expiry = d10.toISOString().slice(0, 10);

      self.state.miles = [
        { id: uid(), airline: 'GOL',   program: 'Smiles',          code: 'SM00123456' },
        { id: uid(), airline: 'LATAM', program: 'LATAM Pass',      code: 'LA98765432' },
      ];
      self.render();
    }, 600);
  };

  // ---------- Render ----------
  MeusDocumentosWidget.prototype.render = function () {
    var s = this.state;
    this.root.innerHTML =
      this._sectionDocs() +
      '<div class="section">' + this._sectionMiles() + '</div>';
    this._bindRoot();
    this._renderModal();
  };

  MeusDocumentosWidget.prototype._sectionDocs = function () {
    var s = this.state;
    var body;
    if (s.loading) {
      body = '<div class="list">' + Array(3).fill('<div class="card sk sk-card"></div>').join('') + '</div>';
    } else if (!s.docs.length) {
      body =
        '<div class="empty">' +
          '<div class="empty-icon">' + ICON.folder + '</div>' +
          '<div class="empty-text">Adicione seus documentos de viagem</div>' +
        '</div>';
    } else {
      body = '<div class="list">' + s.docs.map(this._docCard, this).join('') + '</div>';
    }
    return (
      '<div class="section">' +
        '<div class="sec-head">' +
          '<div>' +
            '<h2 class="sec-title">Documentos</h2>' +
            '<p class="sec-sub">Documentos de identificação e viagem</p>' +
          '</div>' +
          '<button class="btn btn-ghost" data-action="add-doc">' + ICON.plus + ' Adicionar</button>' +
        '</div>' + body +
      '</div>'
    );
  };

  MeusDocumentosWidget.prototype._docCard = function (d) {
    if (this.state.confirming && this.state.confirming.type === 'doc' && this.state.confirming.id === d.id) {
      return (
        '<div class="confirm">' +
          '<div class="confirm-text">Excluir este documento?</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button class="btn btn-secondary" data-action="cancel-del">Cancelar</button>' +
            '<button class="btn btn-danger" data-action="confirm-del-doc" data-id="' + d.id + '">Excluir</button>' +
          '</div>' +
        '</div>'
      );
    }
    var country = findCountry(d.country);
    var v = validityState(d.expiry);
    var typeLabel = d.type === 'Outros' && d.customName ? esc(d.customName) : esc(d.type);
    return (
      '<div class="card">' +
        '<div class="card-icon">' + iconForDoc(d.type) + '</div>' +
        '<div class="card-body">' +
          '<p class="card-title">' + typeLabel + '</p>' +
          '<div class="card-meta">' +
            (country ? '<span>' + country.flag + ' ' + esc(country.name) + '</span>' : '') +
            '<span class="num">' + esc(maskTail(d.number)) + '</span>' +
            (v ? '<span class="badge ' + v.key + '">' + v.label + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="card-actions">' +
          '<button class="icon-btn" title="Editar" aria-label="Editar" data-action="edit-doc" data-id="' + d.id + '">' + ICON.edit + '</button>' +
          '<button class="icon-btn danger" title="Excluir" aria-label="Excluir" data-action="del-doc" data-id="' + d.id + '">' + ICON.trash + '</button>' +
        '</div>' +
      '</div>'
    );
  };

  MeusDocumentosWidget.prototype._sectionMiles = function () {
    var s = this.state;
    var body;
    if (s.loading) {
      body = '<div class="list">' + Array(2).fill('<div class="card sk sk-card"></div>').join('') + '</div>';
    } else if (!s.miles.length) {
      body =
        '<div class="empty">' +
          '<div class="empty-icon">' + ICON.miles + '</div>' +
          '<div class="empty-text">Adicione seus programas de fidelidade</div>' +
        '</div>';
    } else {
      body = '<div class="list">' + s.miles.map(this._milesCard, this).join('') + '</div>';
    }
    return (
      '<div class="sec-head">' +
        '<div>' +
          '<h2 class="sec-title">Programas de milhas</h2>' +
          '<p class="sec-sub">Acumule e use seus pontos</p>' +
        '</div>' +
        '<button class="btn btn-ghost" data-action="add-miles">' + ICON.plus + ' Adicionar</button>' +
      '</div>' + body
    );
  };

  MeusDocumentosWidget.prototype._milesCard = function (m) {
    if (this.state.confirming && this.state.confirming.type === 'miles' && this.state.confirming.id === m.id) {
      return (
        '<div class="confirm">' +
          '<div class="confirm-text">Excluir este programa?</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button class="btn btn-secondary" data-action="cancel-del">Cancelar</button>' +
            '<button class="btn btn-danger" data-action="confirm-del-miles" data-id="' + m.id + '">Excluir</button>' +
          '</div>' +
        '</div>'
      );
    }
    var revealed = !!this.state.revealed[m.id];
    var codeShown = revealed ? esc(m.code) : esc(maskTail(m.code));
    return (
      '<div class="card">' +
        '<div class="card-icon">' + ICON.plane + '</div>' +
        '<div class="card-body">' +
          '<p class="card-title">' + esc(m.program) + '</p>' +
          '<div class="card-meta">' +
            '<span>' + esc(m.airline) + '</span>' +
          '</div>' +
          '<div class="card-meta" style="margin-top:6px;">' +
            '<span class="num">' + codeShown + '</span>' +
            '<button class="icon-btn" data-action="reveal" data-id="' + m.id + '" ' +
              'aria-label="' + (revealed ? 'Ocultar código' : 'Revelar código') + '" ' +
              'title="' + (revealed ? 'Ocultar' : 'Revelar') + '">' +
              (revealed ? ICON.eyeOff : ICON.eye) +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="card-actions">' +
          '<button class="icon-btn" title="Editar" aria-label="Editar" data-action="edit-miles" data-id="' + m.id + '">' + ICON.edit + '</button>' +
          '<button class="icon-btn danger" title="Excluir" aria-label="Excluir" data-action="del-miles" data-id="' + m.id + '">' + ICON.trash + '</button>' +
        '</div>' +
      '</div>'
    );
  };

  // ---------- Eventos do root ----------
  MeusDocumentosWidget.prototype._bindRoot = function () {
    var self = this;
    this.root.onclick = function (e) {
      var t = e.target.closest('[data-action]');
      if (!t) return;
      var action = t.getAttribute('data-action');
      var id = t.getAttribute('data-id');
      switch (action) {
        case 'add-doc':   self.openModal('doc'); break;
        case 'add-miles': self.openModal('miles'); break;
        case 'edit-doc':  self.openModal('doc',   self._find('docs', id)); break;
        case 'edit-miles':self.openModal('miles', self._find('miles', id)); break;
        case 'del-doc':   self.state.confirming = { type: 'doc', id: id }; self.render(); break;
        case 'del-miles': self.state.confirming = { type: 'miles', id: id }; self.render(); break;
        case 'cancel-del':self.state.confirming = null; self.render(); break;
        case 'confirm-del-doc':
          self.state.docs = self.state.docs.filter(function (x) { return x.id !== id; });
          self.state.confirming = null; self.render();
          self.toast('Documento excluído', 'success'); break;
        case 'confirm-del-miles':
          self.state.miles = self.state.miles.filter(function (x) { return x.id !== id; });
          self.state.confirming = null; self.render();
          self.toast('Programa excluído', 'success'); break;
        case 'reveal':
          self.state.revealed[id] = !self.state.revealed[id]; self.render(); break;
      }
    };
  };

  MeusDocumentosWidget.prototype._find = function (collection, id) {
    var arr = this.state[collection];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  };

  // ---------- Modal ----------
  MeusDocumentosWidget.prototype.openModal = function (tab, editing) {
    this.state.modal = {
      tab: tab || 'doc',
      editing: editing || null,
      form: editing ? Object.assign({}, editing) : this._emptyForm(tab || 'doc'),
      errors: {},
    };
    this._renderModal();
  };
  MeusDocumentosWidget.prototype.closeModal = function () {
    this.state.modal = null;
    this._renderModal();
  };
  MeusDocumentosWidget.prototype._emptyForm = function (tab) {
    if (tab === 'miles') return { airline: '', program: '', code: '' };
    return { type: '', country: '', customName: '', fullName: '', number: '', expiry: '' };
  };

  MeusDocumentosWidget.prototype._renderModal = function () {
    var m = this.state.modal;
    if (!m) { this.modalHost.innerHTML = ''; return; }
    var isEdit = !!m.editing;
    var title = isEdit
      ? (m.tab === 'doc' ? 'Editar documento' : 'Editar programa de milhas')
      : 'Adicionar';

    var tabsHtml = isEdit ? '' : (
      '<div class="modal-tabs">' +
        '<button class="tab ' + (m.tab === 'doc' ? 'active' : '') + '" data-tab="doc">Documento</button>' +
        '<button class="tab ' + (m.tab === 'miles' ? 'active' : '') + '" data-tab="miles">Programa de milhas</button>' +
      '</div>'
    );

    var bodyHtml = m.tab === 'doc' ? this._formDoc(m) : this._formMiles(m);

    this.modalHost.innerHTML =
      '<div class="backdrop" data-modal-backdrop>' +
        '<div class="modal" role="dialog" aria-modal="true" aria-label="' + title + '">' +
          '<div class="modal-head">' +
            '<h3 class="modal-title">' + title + '</h3>' +
            tabsHtml +
          '</div>' +
          '<div class="modal-body">' + bodyHtml + '</div>' +
          '<div class="modal-foot">' +
            '<button class="btn btn-secondary" data-modal-close>Cancelar</button>' +
            '<button class="btn btn-primary" data-modal-save>' + ICON.check + ' Salvar</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    this._bindModal();
  };

  MeusDocumentosWidget.prototype._formDoc = function (m) {
    var f = m.form, e = m.errors;
    var countryOpts = '<option value="">Selecione um país</option>' +
      COUNTRIES.map(function (c) {
        return '<option value="' + c.code + '"' + (c.code === f.country ? ' selected' : '') + '>' +
          c.flag + '  ' + esc(c.name) + '</option>';
      }).join('');
    var typeOpts = '<option value="">Selecione o tipo</option>' +
      DOC_TYPES.map(function (t) {
        return '<option value="' + esc(t) + '"' + (t === f.type ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('');
    var customField = f.type === 'Outros' ? (
      '<div class="field">' +
        '<label>Nome do documento<span class="req">*</span></label>' +
        '<input class="input ' + (e.customName ? 'error' : '') + '" name="customName" value="' + esc(f.customName) + '" placeholder="Ex: Carteirinha do clube"/>' +
        (e.customName ? '<div class="err">' + e.customName + '</div>' : '') +
      '</div>'
    ) : '';
    return (
      '<div class="field"><label>País de emissão<span class="req">*</span></label>' +
        '<select class="select ' + (e.country ? 'error' : '') + '" name="country">' + countryOpts + '</select>' +
        (e.country ? '<div class="err">' + e.country + '</div>' : '') +
      '</div>' +
      '<div class="field"><label>Tipo de documento<span class="req">*</span></label>' +
        '<select class="select ' + (e.type ? 'error' : '') + '" name="type">' + typeOpts + '</select>' +
        (e.type ? '<div class="err">' + e.type + '</div>' : '') +
      '</div>' + customField +
      '<div class="field"><label>Nome completo conforme documento<span class="req">*</span></label>' +
        '<input class="input ' + (e.fullName ? 'error' : '') + '" name="fullName" value="' + esc(f.fullName) + '" placeholder="Como está escrito no documento"/>' +
        (e.fullName ? '<div class="err">' + e.fullName + '</div>' : '') +
      '</div>' +
      '<div class="field"><label>Número do documento<span class="req">*</span></label>' +
        '<input class="input ' + (e.number ? 'error' : '') + '" name="number" value="' + esc(f.number) + '" placeholder="Apenas o número"/>' +
        (e.number ? '<div class="err">' + e.number + '</div>' : '') +
      '</div>' +
      '<div class="field"><label>Validade</label>' +
        '<input type="date" class="input ' + (e.expiry ? 'error' : '') + '" name="expiry" value="' + esc(f.expiry) + '"/>' +
        (e.expiry ? '<div class="err">' + e.expiry + '</div>' : '<div class="hint">Deixe vazio se não expira</div>') +
      '</div>'
    );
  };

  MeusDocumentosWidget.prototype._formMiles = function (m) {
    var f = m.form, e = m.errors;
    var airlineOpts = '<option value="">Selecione a companhia</option>' +
      AIRLINES.map(function (a) {
        return '<option value="' + esc(a) + '"' + (a === f.airline ? ' selected' : '') + '>' + esc(a) + '</option>';
      }).join('');
    return (
      '<div class="field"><label>Companhia aérea<span class="req">*</span></label>' +
        '<select class="select ' + (e.airline ? 'error' : '') + '" name="airline">' + airlineOpts + '</select>' +
        (e.airline ? '<div class="err">' + e.airline + '</div>' : '') +
      '</div>' +
      '<div class="field"><label>Nome do programa<span class="req">*</span></label>' +
        '<input class="input ' + (e.program ? 'error' : '') + '" name="program" value="' + esc(f.program) + '" placeholder="Ex: Smiles, LATAM Pass"/>' +
        (e.program ? '<div class="err">' + e.program + '</div>' : '') +
      '</div>' +
      '<div class="field"><label>Número do cliente / código fidelidade<span class="req">*</span></label>' +
        '<input class="input ' + (e.code ? 'error' : '') + '" name="code" value="' + esc(f.code) + '" placeholder="Seu código no programa"/>' +
        (e.code ? '<div class="err">' + e.code + '</div>' : '') +
      '</div>'
    );
  };

  MeusDocumentosWidget.prototype._bindModal = function () {
    var self = this;
    var bd = this.modalHost.querySelector('[data-modal-backdrop]');
    if (!bd) return;
    bd.addEventListener('click', function (e) {
      if (e.target === bd) self.closeModal();
    });
    var tabs = this.modalHost.querySelectorAll('[data-tab]');
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-tab');
        self.state.modal.tab = t;
        self.state.modal.form = self._emptyForm(t);
        self.state.modal.errors = {};
        self._renderModal();
      });
    });
    this.modalHost.querySelector('[data-modal-close]').addEventListener('click', function () { self.closeModal(); });
    this.modalHost.querySelector('[data-modal-save]').addEventListener('click', function () { self._save(); });

    var inputs = this.modalHost.querySelectorAll('.input, .select');
    inputs.forEach(function (el) {
      el.addEventListener('input', function () {
        var name = el.getAttribute('name');
        self.state.modal.form[name] = el.value;
        if (name === 'type') self._renderModal();
      });
      el.addEventListener('change', function () {
        var name = el.getAttribute('name');
        self.state.modal.form[name] = el.value;
      });
    });
  };

  MeusDocumentosWidget.prototype._save = function () {
    var m = this.state.modal;
    var f = m.form;
    var errors = {};
    if (m.tab === 'doc') {
      if (!f.country)  errors.country = 'Selecione o país';
      if (!f.type)     errors.type    = 'Selecione o tipo';
      if (f.type === 'Outros' && !String(f.customName || '').trim()) errors.customName = 'Informe o nome';
      if (!String(f.fullName || '').trim()) errors.fullName = 'Informe o nome completo';
      if (!String(f.number   || '').trim()) errors.number   = 'Informe o número';
      if (f.expiry && !m.editing) {
        if (f.expiry < todayISO()) errors.expiry = 'Data de validade não pode ser retroativa';
      }
    } else {
      if (!f.airline)                       errors.airline = 'Selecione a companhia';
      if (!String(f.program || '').trim()) errors.program = 'Informe o programa';
      if (!String(f.code    || '').trim()) errors.code    = 'Informe o código';
    }
    m.errors = errors;
    if (Object.keys(errors).length) {
      this._renderModal();
      this.toast('Verifique os campos obrigatórios', 'error');
      return;
    }

    if (m.tab === 'doc') {
      var doc = {
        id: m.editing ? m.editing.id : uid(),
        type: f.type, country: f.country,
        customName: f.customName || '', fullName: f.fullName,
        number: f.number, expiry: f.expiry || '',
      };
      if (m.editing) {
        this.state.docs = this.state.docs.map(function (x) { return x.id === doc.id ? doc : x; });
      } else {
        this.state.docs.push(doc);
      }
    } else {
      var prog = {
        id: m.editing ? m.editing.id : uid(),
        airline: f.airline, program: f.program, code: f.code,
      };
      if (m.editing) {
        this.state.miles = this.state.miles.map(function (x) { return x.id === prog.id ? prog : x; });
      } else {
        this.state.miles.push(prog);
      }
    }
    this.toast(m.editing ? 'Alterações salvas' : 'Adicionado com sucesso', 'success');
    this.closeModal();
    this.render();
  };

  MeusDocumentosWidget.prototype.toast = function (text, kind) {
    var t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.textContent = text;
    this.toastHost.appendChild(t);
    setTimeout(function () {
      t.style.transition = 'opacity .25s, transform .25s';
      t.style.opacity = '0';
      t.style.transform = 'translateY(-6px)';
      setTimeout(function () { t.remove(); }, 260);
    }, 2400);
  };

  // ---------- API pública ----------
  var API = {
    mount: function (target) {
      var host;
      if (!target) host = document.body;
      else if (typeof target === 'string') host = document.querySelector(target);
      else host = target;
      if (!host) { console.warn('[MeusDocumentos] alvo não encontrado:', target); return null; }
      var container = document.createElement('div');
      container.setAttribute('data-meus-documentos', '');
      host.appendChild(container);
      return new MeusDocumentosWidget(container);
    },
    version: '1.0.0',
  };

  global.MeusDocumentos = API;
})(typeof window !== 'undefined' ? window : this);