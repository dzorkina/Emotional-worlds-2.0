const feedback = document.querySelector('#feedback');
feedback.addEventListener('submit', async event => {
  event.preventDefault();
  const status = feedback.querySelector('.status');
  const button = feedback.querySelector('button');
  if (button.disabled) return;
  if (!feedback.elements.message.value.trim()) {
    status.textContent = 'Write a note before sending.';
    feedback.elements.message.focus();
    return;
  }
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(feedback.action, {
      method:'POST', body:new FormData(feedback), headers:{Accept:'application/json'}
    });
    if (!response.ok) throw new Error();
    feedback.reset();
    status.textContent = 'Thank you. Your feedback was sent.';
  } catch {
    status.textContent = 'Your note could not be sent. Your text is still here so you can try again.';
  } finally { button.disabled = false; }
});
const selectedWorld = new URLSearchParams(location.search).get('world');
const worldField = feedback.elements.world;
if (Array.from(worldField.options).some(option => option.value === selectedWorld)) {
  worldField.value = selectedWorld;
}
