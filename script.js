// Keep track of the current dog URL for copying
let dogURL = "";

/**
 * UI Helper Functions
 * These functions handle showing and hiding loaders, errors, and content.
 */
function showLoader(cardId) {
  // Hide placeholder and error messages
  const placeholder = document.querySelector(`#${cardId}-content .placeholder`);
  if (placeholder) placeholder.classList.add("hidden");

  document.getElementById(`${cardId}-error`).classList.add("hidden");

  // Hide specific content elements while loading
  if (cardId === 'dog') {
    document.getElementById("dogImg").classList.add("hidden");
    document.getElementById("breed").classList.add("hidden");
    document.getElementById("dog-copy-btn").classList.add("hidden");
  } else if (cardId === 'joke') {
    document.getElementById("joke-text").classList.add("hidden");
  } else if (cardId === 'user') {
    document.getElementById("user-info").classList.add("hidden");
  } else if (cardId === 'post') {
    document.getElementById("post-data").classList.add("hidden");
  }

  // Show the loader spinner
  document.getElementById(`${cardId}-loader`).classList.remove("hidden");
}

function hideLoader(cardId) {
  document.getElementById(`${cardId}-loader`).classList.add("hidden");
}

function showError(cardId, message) {
  hideLoader(cardId);
  const errorEl = document.getElementById(`${cardId}-error`);
  errorEl.innerText = '⚠️ ' + message;
  errorEl.classList.remove("hidden");
}

/**
 * Fetch a random dog image and its breed
 */
async function getDog() {
  showLoader("dog");
  try {
    const res = await fetch("https://dog.ceo/api/breeds/image/random");
    if (!res.ok) throw new Error("Failed fetching");
    const data = await res.json();

    dogURL = data.message;

    const dogImg = document.getElementById("dogImg");
    dogImg.src = dogURL;

    // Extract breed from URL structure: e.g. https://images.dog.ceo/breeds/hound-afghan/img.jpg
    const parts = dogURL.split("/");
    const breedName = parts[4].replace("-", " ").toUpperCase();

    document.getElementById("breed").innerText = "Breed: " + breedName;

    // Show content properly once loaded
    dogImg.onload = () => {
      hideLoader("dog");
      dogImg.classList.remove("hidden");
      document.getElementById("breed").classList.remove("hidden");
      document.getElementById("dog-copy-btn").classList.remove("hidden");
    };
  } catch (error) {
    showError("dog", "Error fetching dog. Please try again.");
  }
}

/**
 * Copy the current dog image URL to clipboard
 */
function copyDogURL() {
  if (!dogURL) return;

  // Use modern clipboard API
  navigator.clipboard.writeText(dogURL)
    .then(() => {
      const copyBtn = document.getElementById("dog-copy-btn");
      const originalText = copyBtn.innerText;
      copyBtn.innerText = "Copied! ✔";
      copyBtn.classList.add("btn-success");

      // Reset button text after 2 seconds
      setTimeout(() => {
        copyBtn.innerText = "Copy URL";
        copyBtn.classList.remove("btn-success");
      }, 2000);
    })
    .catch(err => {
      showError("dog", "Failed to copy URL to clipboard.");
    });
}

/**
 * Fetch a random joke
 */
async function getJoke() {
  showLoader("joke");
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    if (!res.ok) throw new Error("Failed fetching");
    const data = await res.json();

    document.getElementById("setup").innerText = data.setup;
    document.getElementById("punchline").innerText = data.punchline;

    // Show content
    hideLoader("joke");
    document.getElementById("joke-text").classList.remove("hidden");
  } catch (error) {
    showError("joke", "Error fetching joke. Please try again.");
  }
}

/**
 * Fetch a random user profile
 */
async function getUser() {
  showLoader("user");
  try {
    const res = await fetch("https://randomuser.me/api/");
    if (!res.ok) throw new Error("Failed fetching");
    const data = await res.json();

    const user = data.results[0];

    const userImg = document.getElementById("userImg");
    userImg.src = user.picture.large;
    document.getElementById("name").innerText = `${user.name.first} ${user.name.last}`;
    document.getElementById("email").innerText = user.email;
    document.getElementById("country").innerText = user.location.country;

    // Show content after image loads
    userImg.onload = () => {
      hideLoader("user");
      document.getElementById("user-info").classList.remove("hidden");
    };
  } catch (error) {
    showError("user", "Error fetching user. Please try again.");
  }
}

/**
 * Fetch a random post
 */
async function getPost() {
  showLoader("post");
  try {
    // Pick a random post ID between 1 and 100 to make it dynamic
    const randomPostId = Math.floor(Math.random() * 100) + 1;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomPostId}`);
    if (!res.ok) throw new Error("Failed fetching");
    const data = await res.json();

    document.getElementById("title").innerText = data.title;
    document.getElementById("body").innerText = data.body;

    // Show content
    hideLoader("post");
    document.getElementById("post-data").classList.remove("hidden");
  } catch (error) {
    showError("post", "Error fetching post. Please try again.");
  }
}