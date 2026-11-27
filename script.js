
console.log("Welcome to Spotify");

// Song data
let songs = [
    {
        songName: "12 to 12 - Somber",
        filePath: "songs/12to12.mp3",
        coverPath: "covers/1.jpeg"
    },
    {
        songName: "Dress - Taylor Swift",
        filePath: "songs/dress.mp3",
        coverPath: "covers/2.jpg"
    },
    {
        songName: "ExtraL - Jennie feat. Doechii",
        filePath: "songs/Extral.mp3",
        coverPath: "covers/3.jpeg"
    },
    {
        songName: "Into You - Ariana Grande",
        filePath: "songs/into you.mp3",
        coverPath: "covers/4.jpeg"
    },
    {
        songName: "On The Floor - JLO",
        filePath: "songs/JLO.mp3",
        coverPath: "covers/5.jpg"
    },
    {
        songName: "Maniac - Conan Gray",
        filePath: "songs/maniac.mp3",
        coverPath: "covers/6.jpeg"
    },
    {
        songName: "Midnight Sun - Zara Larsson",
        filePath: "songs/midnightsun.mp3",
        coverPath: "covers/7.jpeg"
    },
    {
        songName: "Sao Paulo - The Weeknd",
        filePath: "songs/weekend.mp3",
        coverPath: "covers/8.jpeg"
    }
];

// Initialize variables
let songIndex = 0;
let audioElement = new Audio(songs[0].filePath);

let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");

let songItems = Array.from(document.getElementsByClassName("songItem"));

// Populate song list
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Update play icons
const makeAllPlays = () => {
    document.querySelectorAll(".songItemPlay").forEach((element) => {
        element.classList.remove("fa-pause-circle");
        element.classList.add("fa-play-circle");
    });
};

// Play a selected song
const playSong = (index) => {
    songIndex = index;

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;

    audioElement.play()
        .then(() => {
            masterPlay.classList.remove("fa-play-circle");
            masterPlay.classList.add("fa-pause-circle");
            gif.style.opacity = 1;

            makeAllPlays();

            let currentIcon = document.getElementById(songIndex);
            currentIcon.classList.remove("fa-play-circle");
            currentIcon.classList.add("fa-pause-circle");
        })
        .catch((error) => {
            console.error("Unable to play song:", error);
        });
};

// Master play/pause button
masterPlay.addEventListener("click", () => {
    if (audioElement.paused) {
        audioElement.play()
            .then(() => {
                masterPlay.classList.remove("fa-play-circle");
                masterPlay.classList.add("fa-pause-circle");
                gif.style.opacity = 1;

                let currentIcon = document.getElementById(songIndex);
                currentIcon.classList.remove("fa-play-circle");
                currentIcon.classList.add("fa-pause-circle");
            })
            .catch(error => console.error("Playback error:", error));
    } else {
        audioElement.pause();

        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");

        gif.style.opacity = 0;
        makeAllPlays();
    }
});

// Individual song play buttons
document.querySelectorAll(".songItemPlay").forEach((element) => {
    element.addEventListener("click", (e) => {
        let clickedIndex = parseInt(e.target.id);

        if (clickedIndex === songIndex && !audioElement.paused) {
            audioElement.pause();

            e.target.classList.remove("fa-pause-circle");
            e.target.classList.add("fa-play-circle");

            masterPlay.classList.remove("fa-pause-circle");
            masterPlay.classList.add("fa-play-circle");

            gif.style.opacity = 0;
        } else {
            playSong(clickedIndex);
        }
    });
});

// Update progress bar
audioElement.addEventListener("timeupdate", () => {
    if (!isNaN(audioElement.duration) && audioElement.duration > 0) {
        let progress = (audioElement.currentTime / audioElement.duration) * 100;
        myProgressBar.value = progress;
    }
});

// Seek through song
myProgressBar.addEventListener("input", () => {
    if (audioElement.duration) {
        audioElement.currentTime =
            (myProgressBar.value / 100) * audioElement.duration;
    }
});

// Reset progress when song changes
audioElement.addEventListener("ended", () => {
    if (songIndex < songs.length - 1) {
        playSong(songIndex + 1);
    } else {
        playSong(0);
    }
});

// Next button
document.getElementById("next").addEventListener("click", () => {
    let nextIndex = (songIndex + 1) % songs.length;
    playSong(nextIndex);
});

// Previous button
document.getElementById("previous").addEventListener("click", () => {
    let previousIndex = (songIndex - 1 + songs.length) % songs.length;
    playSong(previousIndex);
});
