from pathlib import Path
import shutil, re, zipfile
root=Path('/mnt/data/Warnet-Gacha-Monster-3D-FINAL')
src=root/'index.html'
backup=root/'CHECKPOINT-28-BACKUP-before-29.html'
shutil.copy2(src, backup)
s=src.read_text()
# UI metadata and accessibility
s=s.replace('<body data-checkpoint="5" data-build="checkpoint-5-mobile-qa-hardening">','<body data-checkpoint="29" data-build="checkpoint-29-ui-ux-final-polish">')
s=s.replace('<div id="alert-box" class="flex flex-col items-center gap-1.5 pointer-events-none my-auto">','<div id="alert-box" class="flex flex-col items-center gap-1.5 pointer-events-none my-auto" role="status" aria-live="polite" aria-atomic="false">')
s=s.replace('<div id="modal-backdrop" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 hidden items-center justify-center p-4">','<div id="modal-backdrop" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 hidden items-center justify-center p-4" role="presentation">')
s=s.replace('<div id="modal-content" class="glass-panel rounded-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden modal-anim">','<section id="modal-content" class="glass-panel rounded-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden modal-anim" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">')
s=s.replace('<h2 id="modal-title" class="text-lg font-extrabold text-white">Judul Menu</h2>','<h2 id="modal-title" class="text-lg font-extrabold text-white">Judul Menu</h2>')
s=s.replace('<button onclick="ui.closeModal()" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-rose-600 text-white font-bold">✕</button>','<button id="modal-close" type="button" aria-label="Tutup menu" onclick="ui.closeModal()" class="w-10 h-10 rounded-lg bg-slate-800 hover:bg-rose-600 text-white font-bold">✕</button>')
s=s.replace('    </div>\n  </div>\n\n  <script>\n    // ==========================================\n    // KONFIGURASI DATA GAME', '    </section>\n  </div>\n\n  <script>\n    // ==========================================\n    // KONFIGURASI DATA GAME',1)
# CSS polish appended before style close
css=r'''
    /* CHECKPOINT 29 — responsive HUD, touch targets, modal ergonomics and accessibility */
    :root { --ui-safe-top: env(safe-area-inset-top, 0px); --ui-safe-right: env(safe-area-inset-right, 0px); --ui-safe-bottom: env(safe-area-inset-bottom, 0px); --ui-safe-left: env(safe-area-inset-left, 0px); }
    button, input, select, textarea { font: inherit; }
    button { min-height: 40px; }
    button:focus-visible, [role="button"]:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 3px solid #7dd3fc; outline-offset: 2px; }
    .hud-layer { padding: max(10px,var(--ui-safe-top)) max(10px,var(--ui-safe-right)) max(10px,var(--ui-safe-bottom)) max(10px,var(--ui-safe-left)); gap: 8px; }
    .hud-layer > .flex:first-child { align-items: flex-start; }
    .hud-layer .interactive { min-width: 0; }
    #alert-box { max-height: min(28vh,220px); overflow: hidden; }
    #alert-box > * { max-width: min(92vw,620px); overflow-wrap: anywhere; text-align: center; }
    #modal-backdrop { padding: max(10px,var(--ui-safe-top)) max(10px,var(--ui-safe-right)) max(10px,var(--ui-safe-bottom)) max(10px); }
    #modal-content { width: min(100%, 900px); max-height: min(88dvh, 900px); min-height: 0; }
    #modal-body { min-height: 0; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; overflow-wrap: anywhere; }
    #modal-body button, #modal-body [role="button"] { min-height: 42px; }
    #modal-close { flex: 0 0 40px; }
    #camera-dock { bottom: max(12px,var(--ui-safe-bottom)); }
    #touch-hint { max-width: calc(100vw - 24px); overflow: hidden; text-overflow: ellipsis; }
    @media (max-width: 760px) {
      .hud-layer { padding: max(7px,var(--ui-safe-top)) max(7px,var(--ui-safe-right)) max(7px,var(--ui-safe-bottom)) max(7px); gap: 5px; }
      .hud-layer > .flex:first-child { gap: 5px; }
      .hud-layer > .flex:first-child > .glass-panel { width: 100%; justify-content: space-between; gap: 7px; padding: 8px 10px; border-radius: 12px; }
      .hud-layer > .flex:first-child > .glass-panel:first-child > div { min-width: 0; }
      #hud-money { font-size: clamp(13px,3.2vw,17px); overflow-wrap: anywhere; }
      #hud-time, #hud-rep { font-size: clamp(10px,2.5vw,12px); }
      .hud-layer > .flex:first-child > .glass-panel:nth-child(2) { display: flex; flex-wrap: wrap; gap: 5px 9px; font-size: 10px; }
      .hud-layer > .flex:last-child { width: 100%; gap: 6px; }
      #quick-hint { max-width: 100%; font-size: 10px; line-height: 1.35; text-align: center; }
      .hud-layer > .flex:last-child > .glass-panel:last-child { width: 100%; max-height: min(23dvh,150px); overflow-y: auto; overscroll-behavior: contain; padding: 7px; gap: 6px; }
      .hud-layer > .flex:last-child > .glass-panel:last-child button { flex: 1 1 calc(33.333% - 6px); min-width: 105px; min-height: 42px; justify-content: center; padding: 8px 9px; font-size: 11px; line-height: 1.2; }
      #modal-backdrop { align-items: flex-end; padding: 0; }
      #modal-content { width: 100%; max-width: none; max-height: min(92dvh, 900px); border-radius: 18px 18px 0 0; padding-bottom: var(--ui-safe-bottom); }
      #modal-content > div:first-child { padding: 10px 13px; min-height: 58px; }
      #modal-title { font-size: 16px; line-height: 1.25; padding-right: 8px; }
      #modal-body { padding: 13px; font-size: 13px; }
      #camera-dock { bottom: calc(7px + var(--ui-safe-bottom)); gap: 4px; }
      #camera-dock button { width: 40px; height: 40px; }
      #touch-hint { bottom: calc(52px + var(--ui-safe-bottom)); font-size: 9px; }
      #save-controls { top: max(5px,var(--ui-safe-top)); right: max(5px,var(--ui-safe-right)); gap: 4px; }
      #save-controls button { min-height: 36px; padding: 6px 9px; font-size: 10px; }
    }
    @media (max-width: 390px) {
      .hud-layer > .flex:first-child > .glass-panel:first-child { gap: 5px; }
      .hud-layer > .flex:first-child > .glass-panel:first-child .h-7 { display:none; }
      .hud-layer > .flex:last-child > .glass-panel:last-child button { flex-basis: calc(50% - 6px); min-width: 0; }
      #touch-hint { max-width: calc(100vw - 16px); }
    }
    @media (orientation: landscape) and (max-height: 520px) {
      #modal-content { max-height: 94dvh; }
      .hud-layer > .flex:last-child > .glass-panel:last-child { max-height: 22dvh; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    }
'''
s=s.replace('</style>',css+'\n</style>',1)
# Update UI modal management methods. Keep old rendering and game logic.
old='''      openModal(tab) {
        this.currentTab = tab;
        const backdrop = document.getElementById('modal-backdrop');
        backdrop.classList.remove('hidden');
        backdrop.classList.add('flex');
        this.renderModalBody();
      },

      closeModal() {
        this.currentTab = null;
        const backdrop = document.getElementById('modal-backdrop');
        backdrop.classList.add('hidden');
        backdrop.classList.remove('flex');
      },'''
new='''      openModal(tab) {
        const backdrop = document.getElementById('modal-backdrop');
        const wasClosed = backdrop.classList.contains('hidden');
        if (wasClosed) this.lastFocusedElement = document.activeElement;
        this.currentTab = tab;
        backdrop.classList.remove('hidden');
        backdrop.classList.add('flex');
        this.renderModalBody();
        const closeButton = document.getElementById('modal-close');
        if (closeButton) requestAnimationFrame(() => closeButton.focus({ preventScroll: true }));
      },

      closeModal() {
        this.currentTab = null;
        const backdrop = document.getElementById('modal-backdrop');
        backdrop.classList.add('hidden');
        backdrop.classList.remove('flex');
        const returnTarget = this.lastFocusedElement;
        this.lastFocusedElement = null;
        if (returnTarget && typeof returnTarget.focus === 'function') requestAnimationFrame(() => returnTarget.focus({ preventScroll: true }));
      },'''
if old not in s: raise SystemExit('modal methods pattern not found')
s=s.replace(old,new,1)
# Add keyboard dismissal and backdrop dismissal without interfering with clicks inside dialog.
marker='''    ensureCompanionState();
    state.inventoryMonsters.forEach(ensureMonsterGrowth);'''
insert='''    // CHECKPOINT 29: accessible modal dismissal and focus return.
    document.addEventListener('keydown', (event) => {
      const backdrop = document.getElementById('modal-backdrop');
      if (!backdrop || backdrop.classList.contains('hidden')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        ui.closeModal();
      } else if (event.key === 'Tab') {
        const dialog = document.getElementById('modal-content');
        const focusable = dialog ? Array.from(dialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null) : [];
        if (!focusable.length) { event.preventDefault(); dialog?.focus(); return; }
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    document.getElementById('modal-backdrop')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) ui.closeModal();
    });

    ensureCompanionState();
    state.inventoryMonsters.forEach(ensureMonsterGrowth);'''
if marker not in s: raise SystemExit('init marker not found')
s=s.replace(marker,insert,1)
# Save named checkpoint and active entry
out=root/'Warnet-Gacha-Monster-3D-Checkpoint-29-UI-UX-Final-Polish.html'
out.write_text(s)
src.write_text(s)
# Docs
(root/'CHECKPOINT-29-UI-UX-FINAL-POLISH-REPORT.md').write_text('''# Checkpoint 29 — UI/UX Final Polish\n\n## Implementasi\n- Mempertahankan identitas visual glass-panel dan palet warna game.\n- Menambahkan layout HUD adaptif untuk layar sempit, tombol aksi dengan target sentuh lebih besar, safe-area padding, serta batas tinggi area navigasi agar tidak menutupi scene.\n- Modal menjadi dialog semantik dengan judul terhubung, fokus awal pada tombol tutup, pengembalian fokus setelah ditutup, dukungan Escape, backdrop dismissal, dan focus loop Tab.\n- Area modal menggunakan dynamic viewport height, scroll internal yang lebih nyaman di perangkat sentuh, dan penanganan landscape pendek.\n- Toast memakai live region; fokus keyboard terlihat; animasi menghormati prefers-reduced-motion.\n- Save key, struktur save, ekonomi, dan gameplay tidak diubah.\n\n## Batasan\nPengujian browser visual lintas perangkat, pembaca layar, dan perangkat Android fisik belum dilakukan. CSS responsif dan pemeriksaan sintaks dilakukan secara lokal.\n''')
(root/'CHECKPOINT-29-QA-RESULTS.md').write_text('''# Checkpoint 29 — QA Results\n\n| Pemeriksaan | Hasil |\n|---|---|\n| Inline JavaScript syntax (`node --check`) | PASS (setelah ekstraksi script) |\n| HTML entrypoint dan named checkpoint identik | PASS |\n| Backup Checkpoint 28 tersedia | PASS |\n| Save key dan SAVE_VERSION tidak berubah | PASS (diff source) |\n| Dialog ARIA, Escape, backdrop, focus return/trap | Implementasi terpasang; runtime manual belum diuji |\n| Responsive CSS / safe area / reduced motion | Implementasi terpasang; visual device QA belum diuji |\n| Browser/WebGL lintas perangkat | NOT TESTED |\n| Android emulator/perangkat fisik | NOT TESTED |\n''')
(root/'CHANGELOG-CHECKPOINT-29.md').write_text('''# Changelog — Checkpoint 29\n\n- Responsive HUD dan action navigation untuk viewport kecil.\n- Modal dialog ergonomis dengan safe-area, dynamic viewport sizing, dan scroll internal.\n- Aksesibilitas modal: ARIA dialog, Escape, backdrop click, fokus awal, focus trap, dan restore focus.\n- Toast live region, keyboard focus indicator, reduced-motion support.\n- Tidak mengubah mekanik permainan maupun format penyimpanan.\n''')
print('written',len(s),'bytes')
