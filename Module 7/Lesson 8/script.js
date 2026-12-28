let movies = [
    { title: "Space Mission", genre: "Sci-Fi", rating: 4.8, views: 950 },
    { title: "Funny Friends", genre: "Comedy", rating: 4.2, views: 700 },
    { title: "Final Battle", genre: "Action", rating: 4.7, views: 1200 },
    { title: "Robot World", genre: "Sci-Fi", rating: 4.5, views: 850 },
    { title: "Hero Mission", genre: "Action", rating: 4.6, views: 1000 }
];
let movieContainer = document.getElementById("movies");

function getPopularity(views) {
    if (views>=1000) return "Very Popular";
    else if (views >= 800) return "Popular";
    else return "Growing";
}
function displayMovies(category) {
    movieContainer.innerHTML = "";

    for (let i=0; i<movies.length; i++  ) {
        let movie = movies[i];
        if (category !== "All" && movie.genre !== category) continue;

        let card= document.createElement("div");
        card.className = "movie-card";
        if (movie.views >= 100) card.classList.add("popular");

        card.innerHTML = `<h3>${movie.title}</h3>
        <p>Genre: ${movie.genre}</p>
        <p>Rating: ⭐ ${movie.rating}</p>
        <p>Popularity: ${getPopularity(movie.views)}</p>
        `
        movieContainer.appendChild(card);
    }
}

document.getElementById("allButton").addEventListener("click",() => displayMovies("All") );
document.getElementById("allAction").addEventListener("click", () => displayMovies("Action"));
document.getElementById("allComedy").addEventListener("click", () => displayMovies("Comedy"));
document.getElementById("allSciFi").addEventListener("click", () => displayMovies("Sci-fi"));