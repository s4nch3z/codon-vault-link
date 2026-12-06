'use strict';

function targetFor(hash) {
  let path;
  try {
    path = decodeURIComponent(hash.replace(/^#/, ''));
  } catch (_) {
    return null;
  }
  if (!path || /^[\/\\]/.test(path) || /[\\\x00-\x1f\x7f-\x9f]/.test(path)) return null;
  if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(path) || path.startsWith('//')) return null;
  if (path.split('/').some(segment => segment === '.' || segment === '..')) return null;
  if (!path.endsWith('.md')) return null;
  return 'obsidian://open?vault=codon-unfold&file=' + encodeURIComponent(path);
}

if (typeof module !== 'undefined') module.exports = { targetFor };

if (typeof document !== 'undefined') {
  const target = targetFor(location.hash);
  const message = document.getElementById('message');
  const link = document.getElementById('open');
  if (target === null) {
    message.textContent = 'This link does not contain a valid vault note path.';
  } else {
    message.textContent = decodeURIComponent(location.hash.replace(/^#/, ''));
    link.textContent = 'Open in Obsidian';
    link.href = target;
    link.hidden = false;
    location.replace(target);
  }
}
