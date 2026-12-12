// Mantém os links e a aparência original; bloqueia apenas suas ações.
function bloquearAcao(event) {
  if (event.target.closest('a, button, [role="button"], summary, .w-dropdown-toggle, input[type="submit"]')) {
    event.preventDefault();
  }
}
document.addEventListener('click', bloquearAcao, true);
document.addEventListener('auxclick', bloquearAcao, true);
document.addEventListener('submit', event => event.preventDefault(), true);
document.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') bloquearAcao(event);
}, true);

// Os vídeos decorativos continuam funcionando.
for (const video of document.querySelectorAll('video[src]')) {
  video.muted = true;
  video.play().catch(() => {});
}
