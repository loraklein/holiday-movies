var source = document.querySelector("#source");
var collection = document.querySelector("#collection");
var statusMessage = document.querySelector("#status");
var loadButton = document.querySelector("#load");

function displayMovies(movies) {
  for (var i = 0; i < movies.length; i++) {
    var card = document.createElement("div");
    card.className = "card";
    var poster = document.createElement("img");
    poster.src = movies[i].image;
    poster.alt = movies[i].name + " movie poster";
    card.appendChild(poster);
    var title = document.createElement("h2");
    title.textContent = movies[i].name;
    card.appendChild(title);
    var details = document.createElement("p");
    details.textContent = movies[i].year + " | Rating: " + movies[i].rating + "/10";
    card.appendChild(details);
    collection.appendChild(card);
  }
}

function loadMovies() {
  collection.textContent = "";
  statusMessage.textContent = "Requesting data...";
  fetch(source.value)
    .then(function(response) {
      console.log(response.status);
      console.log(response.ok);
      statusMessage.textContent = "HTTP status: " + response.status + " | OK: " + response.ok;
      return response.json();
    })
    .then(function(data) {
      displayMovies(data);
    })
    .catch(function(error) {
      console.log(error);
      collection.textContent = "Unable to load holiday movies.";
    });
}
loadButton.addEventListener("click", loadMovies);
