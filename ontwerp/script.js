// Spotify and YouTube load only after a click, so visitors get no third-party cookies up front.
document.querySelectorAll('.player button').forEach((button) => {
  button.addEventListener('click', () => {
    const player = button.parentElement;
    const frame = document.createElement('iframe');
    frame.src = player.dataset.src;
    frame.title = player.dataset.title;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    player.replaceChildren(frame);
    frame.focus();
  });
});
