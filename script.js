(function () {
  // Prominent Antigravity experiment warning modal
  const warningModal = document.getElementById('ai-warning-modal');
  const dismissWarningBtn = document.getElementById('dismiss-warning-modal');
  const reopenWarningBtn = document.getElementById('reopen-warning-modal');

  function openWarningModal() {
    if (!warningModal) return;
    warningModal.removeAttribute('hidden');
    document.body.classList.add('modal-open');
    if (dismissWarningBtn) dismissWarningBtn.focus();
  }

  function closeWarningModal() {
    if (!warningModal) return;
    warningModal.setAttribute('hidden', '');
    document.body.classList.remove('modal-open');
  }

  if (warningModal) {
    document.body.classList.add('modal-open');
    if (dismissWarningBtn) {
      dismissWarningBtn.addEventListener('click', closeWarningModal);
      dismissWarningBtn.focus();
    }
    warningModal.addEventListener('click', function (event) {
      if (event.target === warningModal) {
        closeWarningModal();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !warningModal.hasAttribute('hidden')) {
        closeWarningModal();
      }
    });
  }

  if (reopenWarningBtn) {
    reopenWarningBtn.addEventListener('click', openWarningModal);
  }

  // Theme toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('jadbaz-theme', next);
      } catch (_) {}
    });
  }

  // Legacy 2017 easter egg toggle
  const legacyBtn = document.getElementById('legacy-pill');
  const legacyNote = document.getElementById('legacy-note');
  if (legacyBtn && legacyNote) {
    legacyBtn.addEventListener('click', function () {
      const isHidden = legacyNote.hasAttribute('hidden');
      if (isHidden) {
        legacyNote.removeAttribute('hidden');
        legacyBtn.setAttribute('aria-expanded', 'true');
      } else {
        legacyNote.setAttribute('hidden', '');
        legacyBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Gist topic filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const gistCards = document.querySelectorAll('.gist-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (other) {
        const isActive = other === btn;
        other.classList.toggle('active', isActive);
        other.setAttribute('aria-selected', String(isActive));
      });

      gistCards.forEach(function (card) {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const visible = filter === 'all' || categories.includes(filter);
        if (visible) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // Copy-to-clipboard button for Ansible Galaxy install command
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-copy-target');
      const target = targetId ? document.getElementById(targetId) : null;
      const label = btn.querySelector('.copy-label');
      if (!target || !label) return;

      const text = target.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          label.textContent = 'Copied!';
          setTimeout(function () {
            label.textContent = 'Copy';
          }, 1600);
        }).catch(function () {
          label.textContent = 'Failed';
        });
      }
    });
  });

  // Friendly console nod to the original 2017 index.html
  if (typeof console !== 'undefined' && console.log) {
    console.log(
      '%c jadbaz.github.io %c Upgraded from "Nothing to see here folks, don\'t come back" (2017) ',
      'background:#10b981;color:#062118;font-weight:bold;padding:3px 6px;border-radius:4px 0 0 4px;',
      'background:#151d28;color:#e8edf5;padding:3px 6px;border-radius:0 4px 4px 0;'
    );
  }
})();
