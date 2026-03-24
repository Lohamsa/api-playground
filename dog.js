/**
 * dog.js — Dog Finder API logic
 * Uses: https://dog.ceo/api/breeds/image/random
 */

// Stores current dog image URL for copy functionality
let dogURL = '';

/**
 * Fetch a random dog image from Dog CEO API
 */
async function getDog() {
  showLoader('dog');

  try {
    const res = await fetch('https://dog.ceo/api/breeds/image/random');
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();

    dogURL = data.message;

    const img = document.getElementById('dog-img');
    img.src = dogURL;

    // Wait for image to fully load before showing
    img.onload = () => {
      // Extract breed from URL path: /breeds/<breed-type>/<file.jpg>
      const parts = dogURL.split('/');
      const rawBreed = parts[4] || 'unknown';
      const breedName = rawBreed.replace(/-/g, ' ').toUpperCase();

      document.getElementById('dog-breed').textContent = `🐾 ${breedName}`;

      // Show copy button
      show('copy-btn');

      showResult('dog');
    };

    img.onerror = () => {
      showError('dog', 'Image failed to load. Please try again.');
    };
  } catch (err) {
    showError('dog', 'Could not fetch a dog image. Check your connection.');
  }
}

/**
 * Copy current dog image URL to clipboard
 */
function copyDogURL() {
  if (!dogURL) return;

  navigator.clipboard.writeText(dogURL)
    .then(() => {
      const btn = document.getElementById('copy-btn');
      btn.textContent = '✔ Copied!';
      btn.classList.add('btn-success');
      setTimeout(() => {
        btn.textContent = '🔗 Copy Image URL';
        btn.classList.remove('btn-success');
      }, 2000);
    })
    .catch(() => {
      showError('dog', 'Failed to copy URL to clipboard.');
    });
}
