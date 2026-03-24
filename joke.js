/**
 * joke.js — Joke Generator API logic
 * Uses: https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart
 * (JokeAPI v2 is more reliable than the official-joke-api)
 */

/**
 * Fetch a random two-part joke (safe-mode filters out NSFW content)
 */
async function getJoke() {
  showLoader('joke');

  try {
    // Request a two-part (setup + delivery) safe joke
    const res = await fetch(
      'https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart'
    );

    if (!res.ok) throw new Error('API request failed with status ' + res.status);

    const data = await res.json();

    // JokeAPI returns error flag if no joke found
    if (data.error) throw new Error(data.message || 'No joke returned');

    // Populate the joke elements
    document.getElementById('joke-setup').textContent = data.setup;
    document.getElementById('joke-punchline').textContent = '👉 ' + data.delivery;

    showResult('joke');
  } catch (err) {
    console.error('Joke fetch error:', err);
    showError('joke', 'Could not fetch a joke. Please try again.');
  }
}
