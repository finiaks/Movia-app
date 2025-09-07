const IMG_URL = "https://image.tmdb.org/t/p/w500";
const movieContainer = document.getElementById("movieContainer");

// ✅ Get movie ID from query string (example: movie.html?id=603)
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

async function fetchMovie() {
  if (!movieId) {
    movieContainer.innerHTML = "<p>No movie selected.</p>";
    return;
  }

  try {
    // ✅ Call Netlify function instead of direct TMDb API
    const response = await fetch(
      `/.netlify/functions/movia?path=movie/${movieId}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }

    const movie = await response.json();

    // Build movie details layout
    movieContainer.innerHTML = `
      <div class="movie-details">
        <img src="${
          movie.poster_path
            ? IMG_URL + movie.poster_path
            : "/assets/default.png"
        }" 
             alt="${movie.title}">
        <div class="movie-description">
          <h2>${movie.title}</h2>
          <p><strong>Release Date:</strong> ${movie.release_date || "N/A"}</p>
          <p><strong>Rating:</strong> ${movie.vote_average || "N/A"}</p>
          <p>${movie.overview || "No description available."}</p>
        </div>
      </div>
    `;
  } catch (error) {
    movieContainer.innerHTML = "<p>Error loading movie details.</p>";
    console.error(error);
  }
}

fetchMovie();
