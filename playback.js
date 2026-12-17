function connectPlayback(world, button, status, setMotion, musicOnly = false) {
  const audio = document.getElementById('worldMusic');
  audio.src = 'music/' + world + '.mp3';
  audio.volume = 0.6;
  let started = false;

  audio.addEventListener('playing', () => {
    started = true;
    button.disabled = false;
    button.textContent = musicOnly ? 'Turn music off' : 'Pause';
    status.textContent = '';
    if (!musicOnly) setMotion(true);
  });

  audio.addEventListener('pause', () => {
    button.disabled = false;
    button.textContent = musicOnly ? 'Turn music on' : (started ? 'Resume' : 'Play scene with music');
    status.textContent = '';
    if (!musicOnly) setMotion(false);
  });

  button.onclick = async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    button.disabled = true;
    status.textContent = 'Loading music…';
    try {
      await audio.play();
    } catch {
      button.disabled = false;
      status.textContent = 'Music could not start. Press play to try again.';
    }
  };
}
