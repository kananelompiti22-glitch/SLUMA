var videoData = [
    {id: 1, title: "Dune: Part Two", genre: "Action", year: 2024, duration: "2h 46m", description: "Paul Atreides joins the Fremen and seeks revenge.", image: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc%40._V1_.jpg", trailer: "https://archive.org/embed/dune-part-two-imax-trailer-1-4k-prores"},
    {id: 2, title: "Mission: Impossible — Dead Reckoning", genre: "Action", year: 2023, duration: "2h 43m", description: "Ethan Hunt goes on a dangerous mission to save the world.", image: "https://m.media-amazon.com/images/M/MV5BZWFkMzM4NGEtOGM5ZS00ODg3LWEwNGQtMzRmMzU4OGU2MTgzXkEyXkFqcGc%40._V1_.jpg", trailer: "https://archive.org/embed/mission-impossible-dead-reckoning-part-one-4k-official-trailer-x265"},
    {id: 3, title: "The Batman", genre: "Action", year: 2022, duration: "2h 56m", description: "Batman investigates crime and corruption in Gotham.", image: "https://resizing.flixster.com/HUwAlW1QAya1vlIePUDv3kdzhIE%3D/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzc1OGFlMDI0LTE1ZTEtNDE4ZS04Y2RmLWNjYzcyOWQyZmMyNi5qcGc%3D", trailer: "https://archive.org/embed/the-batman-2022-main-trailer-4k-prores"},
    {id: 4, title: "The Super Mario Bros. Movie", genre: "Comedy", year: 2023, duration: "1h 32m", description: "Mario and Luigi go on an adventure to save a princess.", image: "https://static.cnbetacdn.com/article/2023/1222/203ab2ec24605c0.jpg", trailer: "https://archive.org/embed/youtube-QQPmg5fAfp8"},
    {id: 5, title: "21 Jump Street", genre: "Comedy", year: 2012, duration: "1h 49m", description: "Two police officers go undercover at a high school.", image: "https://media.senscritique.com/media/000005726170/0/21_jump_street.jpg", trailer: "https://archive.org/embed/youtube-72tkzEqUDYI"},
    {id: 6, title: "Paddington 2", genre: "Comedy", year: 2017, duration: "1h 43m", description: "Paddington looks for a special gift for his aunt.", image: "https://www.impawards.com/intl/uk/2017/posters/paddington_two.jpg", trailer: "https://archive.org/embed/turner_video_391959"},
    {id: 7, title: "Our Planet — Earth", genre: "Documentary", year: 2019, duration: "49m", description: "Discover nature and the effects of climate change.", image: "https://www.impawards.com/tv/posters/our_planet_ver2_xlg.jpg", trailer: "https://archive.org/embed/Elephants_Of_Kilimanjaro_Wildlife_Documentary_Real_Wild"},
    {id: 8, title: "The Social Dilemma", genre: "Documentary", year: 2020, duration: "1h 34m", description: "A documentary about social media and its effects.", image: "https://www.impawards.com/tv/posters/social_dilemma_ver3_xxlg.jpg", trailer: "https://archive.org/embed/the-social-dilemma-2020_202108"},
    {id: 9, title: "My Octopus Teacher", genre: "Documentary", year: 2020, duration: "1h 25m", description: "A filmmaker becomes friends with an octopus in South Africa.", image: "https://images.fandango.com/ImageRenderer/0/0/redesign/static/img/default_poster--dark-mode.png/0/images/masterrepository/Fandango/224440/myoctopusteacher-posterart.jpg", trailer: "https://archive.org/embed/my-octopus-teacher-2020_202208"},
    {id: 10, title: "Planet Earth II — Islands", genre: "Documentary", year: 2016, duration: "50m", description: "Explore the animals and plants found on islands.", image: "https://image.tmdb.org/t/p/original/5maYKYzWpE68ycxGh1luu4P2LOS.jpg", trailer: "https://archive.org/embed/turner_video_393858"},
    {id: 11, title: "Johnny English Strikes Again", genre: "Comedy", year: 2018, duration: "1h 29m", description: "A retired secret agent returns to stop a cyber-attack and save Britain.", image: "https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt2366f9a9bb655437/691c8190e5c92c0f547fe9bd/JohnnyEnglishStrikesAgain_Poster_2000x3000_uaa.jpg?width=2560", trailer: "https://archive.org/embed/turner_video_99055"},
    {id: 12, title: "David Attenborough: A Life on Our Planet", genre: "Documentary", year: 2020, duration: "1h 23m", description: "A look at nature and how humans affect the planet.", image: "https://www.impawards.com/intl/uk/tv/posters/david_attenborough_a_life_on_our_planet.jpg", trailer: "https://archive.org/embed/youtube-I0hO7WZkO7g"}
];

var myList = JSON.parse(localStorage.getItem("myList")) || [];
var filteredVideos = videoData;

function isInMyList(id) {
    for (var i = 0; i < myList.length; i++) {
        if (myList[i] == id) {
            return true;
        }
    }
    return false;
}

function makeCard(video) {
    var buttonText = "+ My List";

    if (isInMyList(video.id)) {
        buttonText = "Added";
    }

    var card = '<div class="col-sm-6 col-md-4 col-lg-3">';
    card += '<div class="content-card">';
    card += '<img src="' + video.image + '" alt="' + video.title + '">';
    card += '<div class="card-body">';
    card += '<h5>' + video.title + '</h5>';
    card += '<span class="genre-tag">' + video.genre + '</span>';
    card += '<p class="text-secondary small mt-2">' + video.year + ' | ' + video.duration + '</p>';
    card += '<p class="small text-light">' + video.description + '</p>';
    card += '<button class="btn btn-sm btn-outline-light" onclick="playTrailer(' + video.id + ')">Watch Trailer</button> ';
    card += '<button class="add-btn" onclick="changeList(' + video.id + ')">' + buttonText + '</button>';
    card += '</div></div></div>';

    return card;
}

function playTrailer(videoId) {
    var selectedVideo = null;

    for (var i = 0; i < videoData.length; i++) {
        if (videoData[i].id == videoId) {
            selectedVideo = videoData[i];
        }
    }

    if (selectedVideo == null) {
        return;
    }

    closeTrailer();

    var trailerBox = document.createElement("div");
    trailerBox.className = "trailer-overlay";

    var trailerHTML = '<div class="trailer-box">';
    trailerHTML += '<div class="trailer-header">';
    trailerHTML += '<h3>' + selectedVideo.title + '</h3>';
    trailerHTML += '<button class="close-trailer" onclick="closeTrailer()">X</button>';
    trailerHTML += '</div>';
    trailerHTML += '<div class="trailer-video">';
    trailerHTML += '<iframe src="' + selectedVideo.trailer + '" width="100%" height="384" title="' + selectedVideo.title + ' trailer" allowfullscreen></iframe>';
    trailerHTML += '</div></div>';

    trailerBox.innerHTML = trailerHTML;
    document.body.appendChild(trailerBox);
}

function closeTrailer() {
    var trailerBox = document.querySelector(".trailer-overlay");

    if (trailerBox != null) {
        trailerBox.remove();
    }
}

function showCatalogue(videos) {
    var catalogue = document.getElementById("catalogue-grid");

    if (catalogue != null) {
        catalogue.innerHTML = "";

        var message = document.getElementById("results-message");

        if (videos.length == 0) {
            message.innerHTML = "No titles were found. Try another search.";
        } else {
            message.innerHTML = videos.length + " titles found.";
        }

        for (var i = 0; i < videos.length; i++) {
            catalogue.innerHTML += makeCard(videos[i]);
        }
    }
}

function showTrending() {
    var trending = document.getElementById("trending-section");

    if (trending != null) {
        trending.innerHTML = "";

        for (var i = 0; i < 4; i++) {
            trending.innerHTML += makeCard(videoData[i]);
        }
    }
}

function showMyList() {
    var list = document.getElementById("my-list-grid");
    var message = document.getElementById("my-list-message");

    if (list != null) {
        list.innerHTML = "";
        var savedVideos = [];

        for (var i = 0; i < videoData.length; i++) {
            if (isInMyList(videoData[i].id)) {
                savedVideos.push(videoData[i]);
            }
        }

        if (savedVideos.length == 0) {
            message.classList.remove("d-none");
        } else {
            message.classList.add("d-none");

            for (var i = 0; i < savedVideos.length; i++) {
                list.innerHTML += makeCard(savedVideos[i]);
            }
        }
    }
}

function changeList(id) {
    if (isInMyList(id)) {
        var newList = [];

        for (var i = 0; i < myList.length; i++) {
            if (myList[i] != id) {
                newList.push(myList[i]);
            }
        }

        myList = newList;
    } else {
        myList.push(id);
    }

    localStorage.setItem("myList", JSON.stringify(myList));

    showCatalogue(filteredVideos);
    showTrending();
    showMyList();
}

function searchVideos() {
    var searchBox = document.getElementById("search-input");
    var genreBox = document.getElementById("genre-filter");

    var searchText = searchBox.value.toLowerCase();
    var selectedGenre = genreBox.value;

    filteredVideos = [];

    for (var i = 0; i < videoData.length; i++) {
        var movieTitle = videoData[i].title.toLowerCase();

        if (movieTitle.indexOf(searchText) != -1 && (selectedGenre == "All" || videoData[i].genre == selectedGenre)) {
            filteredVideos.push(videoData[i]);
        }
    }

    showCatalogue(filteredVideos);
}

var searchBox = document.getElementById("search-input");

if (searchBox != null) {
    searchBox.addEventListener("input", searchVideos);
}

var genreBox = document.getElementById("genre-filter");

if (genreBox != null) {
    genreBox.addEventListener("change", searchVideos);
}

var signinForm = document.getElementById("signin-form");

if (signinForm != null) {
    signinForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var message = document.getElementById("signin-message");

        if (signinForm.checkValidity()) {
            message.innerHTML = "<p class='text-success'>Welcome back!</p>";
            signinForm.reset();
        } else {
            signinForm.classList.add("was-validated");
        }
    });
}

var signupForm = document.getElementById("signup-form");

if (signupForm != null) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var password = document.getElementById("signup-password").value;
        var confirmPassword = document.getElementById("confirm-password").value;
        var message = document.getElementById("signup-message");

        if (password != confirmPassword) {
            message.innerHTML = "<p class='text-danger'>Passwords do not match!</p>";
        } else if (signupForm.checkValidity()) {
            message.innerHTML = "<p class='text-success'>Account created successfully!</p>";
            signupForm.reset();
        } else {
            signupForm.classList.add("was-validated");
        }
    });
}

showCatalogue(videoData);
showTrending();
showMyList();

var currentPage = window.location.pathname.split("/").pop();
var pageLinks = document.querySelectorAll(".nav-link[data-page]");

for (var i = 0; i < pageLinks.length; i++) {
    if (pageLinks[i].getAttribute("data-page") == currentPage) {
        pageLinks[i].classList.add("active");
    }
}
