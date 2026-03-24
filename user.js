/**
 * user.js — Random User API logic
 * Uses: https://randomuser.me/api/
 */

/**
 * Fetch a random user profile
 */
async function getUser() {
  showLoader('user');

  try {
    const res = await fetch('https://randomuser.me/api/');
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();

    const user = data.results[0];

    // Set data into the DOM
    const avatar = document.getElementById('user-avatar');
    avatar.src = user.picture.large;
    avatar.alt = `${user.name.first} ${user.name.last}`;

    document.getElementById('user-name').textContent =
      `${user.name.title} ${user.name.first} ${user.name.last}`;
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('user-country').textContent =
      `${user.location.city}, ${user.location.country}`;
    document.getElementById('user-age').textContent =
      `Age ${user.dob.age}`;
    document.getElementById('user-phone').textContent = user.phone;

    // Wait for avatar image to load
    avatar.onload = () => showResult('user');
    avatar.onerror = () => showResult('user'); // still show if img fails
  } catch (err) {
    showError('user', 'Could not fetch a user. Check your connection.');
  }
}
