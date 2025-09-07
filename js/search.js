const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const nav = document.getElementById("nav-links");
const results = document.getElementById("movieContainer");

// ✅ Check login status
const loggedInUser = localStorage.getItem("loggedInUser");

if (!loggedInUser) {
  results.innerHTML = `<p>Please <a href="login.html">login</a> to search movies.</p>`;
} else {
  // Show logout option
  nav.innerHTML = `<a href="home.html">Home</a> <a href="#" id="logout">Logout</a>`;

  // Logout functionality
  document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  });

  // Handle search form
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;

    results.innerHTML = `<p>Loading...</p>`;

    try {
      // ✅ Call Netlify function instead of direct API
      const response = await fetch(
        `/.netlify/functions/movia?path=search/movie&query=${query}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      results.innerHTML = "";

      if (!data.results || data.results.length === 0) {
        results.innerHTML = `<p>No movies found.</p>`;
        return;
      }

      // Display movies
      data.results.forEach((movie) => {
        const poster = movie.poster_path
          ? IMG_URL + movie.poster_path
          : "/assets/default.png";

        const movieCard = `
        <a href="movie.html?id=${movie.id}" class="movie-link">
          <div class="movie-card">
            <img src="${poster}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${
              movie.overview
                ? movie.overview.slice(0, 120) + "..."
                : "No description available."
            }</p>
          </div>
        </a>
      `;
        results.innerHTML += movieCard;
      });
    } catch (error) {
      results.innerHTML = `<p>Error fetching movies. Try again later.</p>`;
      console.error(error);
    }
  });
}
