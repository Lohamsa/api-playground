/**
 * post.js — Post Generator API logic
 * Uses: https://jsonplaceholder.typicode.com/posts/{id}
 */

/**
 * Fetch a random post (ID between 1 and 100)
 */
async function getPost() {
  showLoader('post');

  try {
    // Random post ID for variety
    const id = Math.floor(Math.random() * 100) + 1;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();

    // Populate post content
    document.getElementById('post-id-badge').textContent = `Post #${data.id}`;
    document.getElementById('post-title').textContent = data.title;
    document.getElementById('post-body').textContent = data.body;

    showResult('post');
  } catch (err) {
    showError('post', 'Could not fetch a post. Check your connection.');
  }
}
