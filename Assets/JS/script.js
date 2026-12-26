
var navbar = document.getElementById("navbars");
navbar.innerHTML = `
 <div class="container-fluid">
    <a class="navbar-brand" href="#">
        <img src="Assets/Images/logo.webp" alt="">
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="index.html">Home</a>
        </li>
   <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="songs.html">Songs</a>
        </li>
      <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="album.html">Album</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Music Videos</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Favourites</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="singers.html">Singer</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Contact</a>
        </li>
   
      </ul>
      <form class="d-flex me-5">
       <a href="" class="icon-link"><i class="fa-solid fa-magnifying-glass nav-icon"></i></a>
       <a href="" class="icon-link"><i class="fa-solid fa-circle-user nav-icon"></i></a>
      </form>
    </div>
  </div>

`;


var footers = document.getElementById("footer");
footers.innerHTML = `
 <div class="container p-5">
      <h3 class="mb-4">© 2026 All Rights Reserved. Designed with care and built for a better experience.</h3>
<a href=""><i class="fa-brands fa-facebook-f"></i>
</a>
<a href="www.instagram.com"> <i class="fa-brands fa-instagram"></i>
</a>
<a href="www.youtube.com"><i class="fa-brands fa-youtube"></i>
</a>

  </div> 
`;

var songs = [
    ["Pasoori", "Ali Sethi & Shae Gill", "Coke Studio Season 14", "music1.webp", "Coke Studio  Season 14  Pasoori  Ali Sethi x Shae Gill - Coke Studio Pakistan.mp3"],
    ["Jhol", "Maanu & Annural Khalid", "Jhol", "music2.jpg", "Jhol  Coke Studio Pakistan  Season 15  Maanu x Annural Khalid - Coke Studio Pakistan.mp3"],
    ["Kahani Suno 2.0", "Kaifi Khalil", "Kahani Suno", "music3.jpg", "Kaifi Khalil - Kahani Suno 2.0 [Official Music Video] - Kaifi Khalil.mp3"],
    ["Iraaday", "Abdul Hannan & Rovalio", "Iraaday", "music4.jpg", "Abdul Hannan & Rovalio - Iraaday (Official Music Video) - Abdul Hannan.mp3"],
    ["Jo Tu Na Mila", "Asim Azhar", "Jo Tu Na Mila", "music5.jpg", "Asim Azhar - Jo Tu Na Mila  Kunaal Vermaa - Universal Music India.mp3"]
];

var songcontainer = document.getElementById("songContainer");

if (songcontainer) {
    for (let i = 0; i < songs.length; i++) {
        songcontainer.innerHTML += `
            <div class="col-md-3 mb-4">
                <div class="song-card">
                    <div class="song-image"
                    style="background-image: url('Assets/Images/${songs[i][3]}');">
                        <button class="play-btn text-white" data-song-index="${i}"
                                aria-label="Play ${songs[i][0]}">
                            <i class="fa-solid fa-play"></i>
                        </button>
                    </div>
                    <div class="song-info">
                        <h5>${songs[i][0]}</h5>
                        <p>${songs[i][1]}</p>
                        <span>${songs[i][2]}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

var album = document.getElementById("album-container");


if (album) {
    for (var i = 0; i < songs.length; i++){
        album.innerHTML += `
        <div class="col-md-3 mb-3">
            <div class="card p-3 rounded">
                <img src="./Assets/Images/${songs[i][3]}" alt="">
                <h3 class="text-white mt-3">${songs[i][2]}</h3>
            </div>
        </div>
        `;
    }
}


var singers = [

    ["Atif Aslam","singers1.jpg"],
    ["Nusrat Fateh Ali Khan","singers2.jpg"],
    ["Rahat Fateh Ali Khan","singers3.jpg"],
    ["Ali Zafar","singers4.jpg"],
    ["Farhan Saeed","singers5.jpg"]


];

var singerss = document.getElementById("singers");

if (singerss) {
    for (var row = 0; row < singers.length; row++){
        singerss.innerHTML += `<div class="col-md-3 mb-4">
        <img src="./Assets/Images/${singers[row][1]}" alt="">
      </div>`;
    }
}

var audio = new Audio();
var currentSongIndex = -1;

function setPlayButtonState(index, isPlaying) {
    document.querySelectorAll(".play-btn").forEach(function (button) {
        var buttonIndex = Number(button.dataset.songIndex);
        var icon = button.querySelector("i");

        if (buttonIndex === index && isPlaying) {
            icon.className = "fa-solid fa-pause";
            button.setAttribute("aria-label", "Pause " + songs[index][0]);
        } else {
            icon.className = "fa-solid fa-play";
            button.setAttribute("aria-label", "Play " + songs[buttonIndex][0]);
        }
    });
}

document.querySelectorAll(".play-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        var index = Number(button.dataset.songIndex);

        if (currentSongIndex === index && !audio.paused) {
            audio.pause();
            setPlayButtonState(-1, false);
            return;
        }

        if (currentSongIndex !== index) {
            currentSongIndex = index;
            audio.src = "Assets/Audio/" + songs[index][4];
        }

        audio.play().catch(function (error) {
            console.error("Unable to play the selected song:", error);
        });
    });
});

audio.addEventListener("play", function () {
    setPlayButtonState(currentSongIndex, true);
});

audio.addEventListener("pause", function () {
    if (!audio.ended) {
        setPlayButtonState(-1, false);
    }
});

audio.addEventListener("ended", function () {
    setPlayButtonState(-1, false);
});




