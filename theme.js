const root = document.documentElement;
const control = document.querySelector('.theme-control');
const key = 'vasyl-portfolio-theme';
if (control) {
  const trigger = control.querySelector('.theme-trigger');
  const panel = control.querySelector('.theme-options');
  const options = [...panel.querySelectorAll('[data-theme-option]')];

  function apply(value) {
    if (value === 'dark' || value === 'light') root.dataset.colorTheme = value;
    else delete root.dataset.colorTheme;
    const active = root.dataset.colorTheme || 'system';
    control.dataset.mode = active;
    for (const button of options) {
      const selected = button.dataset.themeOption === active;
      button.setAttribute('aria-pressed', String(selected));
      if (selected) trigger.setAttribute('aria-label', 'Color theme: ' + button.querySelector('span').textContent);
    }
  }

  function close(restoreFocus = false) {
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus();
  }

  apply(root.dataset.colorTheme);
  control.hidden = false;
  trigger.addEventListener('click', () => {
    if (!panel.hidden) return close();
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    panel.querySelector('[aria-pressed=true]').focus();
  });
  for (const button of options) {
    button.addEventListener('click', () => {
      const value = button.dataset.themeOption;
      apply(value);
      try {
        if (value === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      } catch {}
      close(true);
    });
  }
  control.addEventListener('keydown', (event) => {
    if (panel.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const n = options.indexOf(document.activeElement);
      event.preventDefault();
      options[(n + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length].focus();
    }
  });
  control.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !control.contains(event.relatedTarget)) close();
  });
  document.addEventListener('pointerdown', (event) => {
    if (!control.contains(event.target)) close();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
}
