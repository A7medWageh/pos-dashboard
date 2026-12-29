const fs = require('fs');

const source = fs.readFileSync(
  'C:/Users/user/Desktop/pos-dashboard/.qa/assets/index-c299b571.css',
  'utf8'
);

// The scoped chunk targets `.class[data-v-xxxx]`; the clone has no SFC scoping.
const scoped = source.replace(/\[data-v-[0-9a-f]+\]/g, '');

const base = `
/* ── Vuetify-compatible table scaffolding (lives in the live app's global CSS) ── */
.advantages-table-card .v-table {
  display: flex;
  flex-direction: column;
  max-inline-size: 100%;
  border-radius: 0;
}
.advantages-table-card .v-table > .v-table__wrapper > table {
  border-collapse: separate;
  border-spacing: 0;
  inline-size: 100%;
  text-align: start;
}
.advantages-table-card .v-table > .v-table__wrapper > table th,
.advantages-table-card .v-table > .v-table__wrapper > table td {
  vertical-align: middle;
  text-align: start;
}
.advantages-table-card .v-table > .v-table__wrapper > table thead th {
  font-weight: 600;
}

/* ── Menu overlay placement (Vuetify positions this in an overlay in live) ── */
.advantage-icon-picker__menu {
  display: flex;
  flex-direction: column;
}
.advantage-icon-picker__menu .advantage-icon-dropdown {
  max-block-size: 100%;
}

/* ── Shared utilities used by the picker/view markup (Vuetify utilities in live) ── */
.text-primary { color: var(--ds-primary); }
.text-medium-emphasis { color: var(--ds-muted-fg); }
.font-weight-bold { font-weight: 700; }
.text-caption { font-size: 12px; line-height: 1.25rem; letter-spacing: 0.0333em; }
.text-ltr { direction: ltr; }
.text-center { text-align: center; }
.text-sm { font-size: 14px; }
.mb-1 { margin-block-end: 4px; }
.mb-2 { margin-block-end: 8px; }
.me-1 { margin-inline-end: 4px; }

/* ── Toolbar + action buttons (live global stylesheet, TableToolbar/TableActions) ── */
.table-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-block-size:62px;padding-block:12px;padding-inline:16px;border-block-end:1px solid var(--ds-border);background-color:var(--ds-card)}@media (max-width: 600px){.table-toolbar{flex-direction:column;align-items:stretch;gap:10px;padding-inline:12px}}.table-toolbar__search{flex:0 1 360px;min-inline-size:0}@media (max-width: 600px){.table-toolbar__search{flex-basis:auto;inline-size:100%}}.table-toolbar__search-box{position:relative;display:flex;align-items:center;gap:8px;block-size:var(--ds-control-h);inline-size:100%;padding-block:0;padding-inline:14px 6px;border:1px solid var(--ds-input);border-radius:var(--ds-radius-pill);background:var(--ds-card);color:var(--ds-muted-fg);transition:border-color .15s var(--ds-ease-enter),box-shadow .15s var(--ds-ease-enter)}.table-toolbar__search-box:focus-within{border-color:var(--ds-primary);box-shadow:0 0 0 3px var(--ds-primary-soft)}.table-toolbar__search-icon{display:block;flex-shrink:0;block-size:14px;inline-size:14px;color:var(--ds-muted-fg)}.table-toolbar__search-input{flex:1;min-inline-size:0;border:none!important;background:transparent;box-shadow:none!important;color:var(--ds-fg);font-family:Cairo,sans-serif;font-size:14px;line-height:20px;outline:none!important;appearance:none}.table-toolbar__search-input::placeholder{color:var(--ds-muted-fg);opacity:1}.table-toolbar__search-input::-webkit-search-cancel-button{appearance:none}.table-toolbar__clear-btn{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;block-size:26px;inline-size:26px;padding:0;margin:0;border:none;border-radius:var(--ds-radius-pill);background:transparent;color:var(--ds-muted-fg);cursor:pointer}.table-toolbar__clear-btn:hover{background:var(--ds-accent);color:var(--ds-fg)}.table-toolbar__end-group{display:flex;flex-shrink:0;flex-wrap:wrap;align-items:center;gap:8px 12px}@media (max-width: 600px){.table-toolbar__end-group{justify-content:space-between;inline-size:100%}}.table-toolbar__count{flex-shrink:0;color:var(--ds-muted-fg);font-family:Cairo,sans-serif;font-size:13px;font-weight:400;line-height:20px}.table-actions{display:inline-flex;align-items:center;gap:2px}.table-actions__btn{position:relative;display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;block-size:var(--ds-control-h-sm);inline-size:var(--ds-control-h-sm);padding:0;margin:0;border:none;border-radius:var(--ds-radius-sm);background:transparent;color:var(--ds-muted-fg);cursor:pointer;text-decoration:none;transition:background-color .15s var(--ds-ease-enter),color .15s var(--ds-ease-enter)}.table-actions__btn:hover{background-color:var(--ds-accent);color:var(--ds-fg)}.table-actions__btn--view:hover{background-color:var(--ds-primary-soft);color:var(--ds-primary)}.table-actions__btn--delete{color:var(--ds-destructive)}.table-actions__btn--delete:hover{background-color:var(--ds-destructive-soft);color:var(--ds-destructive)}.table-actions__btn svg{display:block;block-size:16px;inline-size:16px}@media (pointer: coarse){.table-actions__btn:after{position:absolute;content:"";inset:-4px}}
`;

const header = `/*
 * 1:1 port of the live advantages module styles
 * (websiteAdvantages chunk: AdvantageIcon / AdvantageIconPicker / modal / view / list).
 * Scoped \`data-v\` selectors were removed; everything else is verbatim.
 */
`;

fs.writeFileSync(
  'C:/Users/user/Desktop/pos-dashboard/src/features/website/features/features.css',
  header + base + scoped + '\n'
);
console.log('written', (header + base + scoped).length);
