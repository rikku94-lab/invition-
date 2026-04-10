/**
 * generateInvitation – reads the friend's name from the input field,
 * injects it into the invitation card, and reveals the card with an
 * animated fade-in effect.
 */
function generateInvitation() {
  var input = document.getElementById('friendName');
  var name = input.value.trim();

  if (!name) {
    input.focus();
    input.style.borderColor = '#e53e3e';
    setTimeout(function () {
      input.style.borderColor = '';
    }, 1200);
    return;
  }

  // Capitalise the first letter of each word for a polished look
  var formattedName = name
    .split(' ')
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');

  document.getElementById('displayName').textContent = formattedName;

  // Re-trigger animation when generating a new card
  var wrapper = document.getElementById('cardWrapper');
  wrapper.classList.remove('visible', 'hidden');

  // Force a reflow so the animation restarts cleanly
  void wrapper.offsetWidth;

  wrapper.classList.add('visible');
}

// Allow pressing Enter in the input field to generate the card
document.getElementById('friendName').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    generateInvitation();
  }
});
