document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn primary').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      // prevent default if inside form submit flow; adjust as needed
      // e.preventDefault();
      try {
        const res = await fetch('/send-sms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'Order accepted by pharmacy owner' })
        });
        const json = await res.json();
        console.log('send-sms response', json);
      } catch (err) {
        console.error('send-sms failed', err);
      }
    });
  });
});