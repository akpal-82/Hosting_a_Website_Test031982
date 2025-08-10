document.addEventListener('DOMContentLoaded', () => {
  const clickMeButton = document.getElementById('clickMeBtn');

  if (clickMeButton) {
    clickMeButton.addEventListener('click', () => {
      alert('Button clicked!');
    });
  }
});
