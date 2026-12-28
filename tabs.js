const tabs = [...document.querySelectorAll('[role="tab"]')];
function activate(id, focus = false) {
  const current = tabs.find(tab => tab.dataset.panel === id) || tabs[0];
  tabs.forEach(tab => {
    const active = tab === current;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.dataset.panel).hidden = !active;
  });
  if (focus) current.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => { location.hash = tab.dataset.panel; activate(tab.dataset.panel); });
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); location.hash = tabs[next].dataset.panel; activate(tabs[next].dataset.panel, true); }
  });
});
window.addEventListener('hashchange', () => activate(location.hash.slice(1)));
activate(location.hash.slice(1));
