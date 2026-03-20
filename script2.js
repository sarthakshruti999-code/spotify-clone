console.log("Let's write JavaScript");

const seekbar = document.getElementById('seekbar');
const circle = document.getElementById('circle');
const playbarButton = document.querySelector("#playbutton img");
const playbarTime = document.getElementById("playbar-time");
const playbarSongName = document.getElementById("playbar-song-name");
const volumeSlider = document.getElementById("volume-slider");

const audio = new Audio(); // Main audio instance
audio.volume = 1; // Default volume

let isDragging = false;
let currentButton = null;
let currentSong = null;

// Volume control
volumeSlider.addEventListener("input", () => {
    audio.volume = parseFloat(volumeSlider.value);
});

// Format time as mm:ss
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
}

// Update seekbar as song plays
audio.addEventListener("timeupdate", () => {
    if (!isDragging && audio.duration) {
        const percentage = (audio.currentTime / audio.duration) * 100;
        circle.style.left = `${percentage}%`;
        playbarTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    }
});

// Seekbar click to seek
document.querySelector(".seekbar").addEventListener("click", e => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    if (audio.duration) {
        audio.currentTime = (audio.duration * percent) / 100;
    }
});

// Circle dragging logic
circle.addEventListener('mousedown', () => {
    isDragging = true;
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', onStopDrag);
});

function onDrag(e) {
    const rect = seekbar.getBoundingClientRect();
    let offsetX = e.clientX - rect.left;
    offsetX = Math.max(0, Math.min(offsetX, rect.width));
    const percent = offsetX / rect.width;
    circle.style.left = `${percent * 100}%`;
}

function onStopDrag(e) {
    const rect = seekbar.getBoundingClientRect();
    let offsetX = e.clientX - rect.left;
    offsetX = Math.max(0, Math.min(offsetX, rect.width));
    const percent = offsetX / rect.width;

    if (audio.duration && !isNaN(audio.duration)) {
        audio.currentTime = percent * audio.duration;
    }

    isDragging = false;
    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup', onStopDrag);
}

// Toggle play/pause from playbar
playbarButton.addEventListener("click", () => {
    if (!audio.src) return;

    if (audio.paused) {
        audio.play();
        playbarButton.src = "pause.svg";
        if (currentButton) currentButton.src = "pause.svg";
    } else {
        audio.pause();
        playbarButton.src = "playbutton.svg";
        if (currentButton) currentButton.src = "playbutton.svg";
    }
});

// Fetch song list
async function getsongs() {
    try {
        let a = await fetch("http://127.0.0.1:3000/.songs/");
        let response = await a.text();
        let div = document.createElement("div");
        div.innerHTML = response;

        let as = div.getElementsByTagName("a");
        let songs = [];

        for (let i = 0; i < as.length; i++) {
            let element = as[i];
            if (element.href.endsWith(".mp3")) {
                songs.push(element.href);
            }
        }

        return songs;
    } catch (error) {
        console.error("Failed to fetch songs:", error);
        return [];
    }
}

// Main app logic
async function main() {
    const songs = await getsongs();
    if (songs.length === 0) {
        alert("No songs found or fetch failed.");
        return;
    }

    const songUL = document.querySelector(".songlist ul");
    songUL.innerHTML = "";

    for (const song of songs) {
        const songName = decodeURIComponent(song.split("/").pop());

        const li = document.createElement("li");
        const lheading = document.createElement("div");
        lheading.className = "lheading";

        const musicIcon = document.createElement("img");
        musicIcon.src = "music.svg";

        const nameDiv = document.createElement("div");
        nameDiv.textContent = songName;

        const artistDiv = document.createElement("div");
        artistDiv.textContent = "shruti";

        const playNowDiv = document.createElement("div");
        playNowDiv.textContent = "Play Now";

        const playButton = document.createElement("img");
        playButton.src = "playbutton.svg";
        playButton.className = "lheadingi";
        playButton.style.cursor = "pointer";

        playButton.addEventListener("click", () => {
            if (audio.src !== song) {
                // New song clicked
                audio.src = song;
                audio.play();

                playButton.src = "pause.svg";
                playbarButton.src = "pause.svg";
                playbarSongName.textContent = songName;

                if (currentButton && currentButton !== playButton) {
                    currentButton.src = "playbutton.svg";
                }

                currentButton = playButton;
                currentSong = song;

            } else {
                // Toggle play/pause for same song
                if (audio.paused) {
                    audio.play();
                    playButton.src = "pause.svg";
                    playbarButton.src = "pause.svg";
                } else {
                    audio.pause();
                    playButton.src = "playbutton.svg";
                    playbarButton.src = "playbutton.svg";
                }
            }
        });

        lheading.appendChild(musicIcon);
        lheading.appendChild(nameDiv);
        lheading.appendChild(artistDiv);
        lheading.appendChild(playNowDiv);
        lheading.appendChild(playButton);

        li.appendChild(lheading);
        songUL.appendChild(li);
    }
}

main();
