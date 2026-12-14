const root = document.documentElement;
const pick = document.querySelector('.theme-picker');
const key = 'vasyl-portfolio-theme';
function apply(value) {
  if (value === 'dark' || value === 'light') root.dataset.colorTheme = value;
  else delete root.dataset.colorTheme;
  pick.value = root.dataset.colorTheme || 'system';
}
if (pick) {
  apply(root.dataset.colorTheme);
  pick.hidden = false;
  pick.addEventListener('change', () => {
    apply(pick.value);
    try {
      if (pick.value === 'system') localStorage.removeItem(key);
      else localStorage.setItem(key, pick.value);
    } catch {}
  });
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
}
