const fetch = require("node-fetch");

exports.handler = async (event) => {
  const API_KEY = process.env.TMDB_API_KEY; // 🔒 hidden in Netlify
  const { path, query } = event.queryStringParameters;

  if (!path) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Path parameter is required" }),
    };
  }

  // Build TMDb API URL
  let url = `https://api.themoviedb.org/3/${path}?api_key=${API_KEY}`;

  // If query is provided (for searches), add it
  if (query) {
    url += `&query=${query}`;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`TMDb API error: ${response.status}`);
    }

    const data = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // allow frontend to call
      },
    };
  } catch (error) {
    console.error("TMDb Fetch Error:", error.message);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch data from TMDb" }),
    };
  }
};
