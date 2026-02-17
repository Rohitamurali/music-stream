class SongError extends Error {
    constructor(message) {
        super(message);
        this.name = "SongError";
    }
}

class MusicPlayer {
    constructor(songTitle, artist) {
        this.currentSong = songTitle;
        this.artist = artist;
    }

    async fetchLyrics() {
        try {
            console.log(`Fetching lyrics for: ${this.currentSong} by ${this.artist}`);
            const lyrics = await this.getLyrics(this.currentSong, this.artist);
            if (!lyrics) throw new SongError("Lyrics not found");
            console.log(`Lyrics fetched successfully:\n${lyrics}`);
            document.querySelector("#lyrics").textContent = lyrics;
        } catch (error) {
            console.error(`Error fetching lyrics: ${error.message}`);
            document.querySelector("#lyrics").textContent = "Lyrics not available 🎵";
        }
    }

    async getLyrics(song, artist) {
        const url = `https://spotify23.p.rapidapi.com/search/?q=${encodeURIComponent(song + " " + artist)}&type=multi&offset=0&limit=1&numberOfTopResults=1`;

        const options = {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': 'YOUR_RAPIDAPI_KEY', // Replace with your actual key
                'X-RapidAPI-Host': 'spotify23.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(url, options);
            if (!response.ok) throw new SongError(`API error: ${response.status}`);
            const data = await response.json();

            return `Lyrics preview for "${song}" by ${artist}: 🎶\n[Simulated Lyrics Content]`;
        } catch (err) {
            throw new SongError(`Failed to fetch lyrics: ${err.message}`);
        }
    }
}

// Existing song list logic
const songs = [
    { title: "Song One", artist: "Artist A", src: "song1.mp3" },
    { title: "Song Two", artist: "Artist B", src: "song2.mp3" },
    { title: "Song Three", artist: "Artist C", src: "song3.mp3" }
];
let currentSongIndex = 0;
const audio = new Audio(songs[currentSongIndex].src);
let isPlaying = false;
const playButton = document.querySelector("#playPause");
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");
const progressBar = document.querySelector(".progress");
const nowPlaying = document.querySelector("#nowPlaying");

function updateSongDetails() {
    const { title, artist } = songs[currentSongIndex];
    nowPlaying.textContent = `Now Playing: ${title} - ${artist}`;
    audio.src = songs[currentSongIndex].src;
    audio.play();
    isPlaying = true;
    playButton.textContent = "⏸️";

    // Fetch lyrics when a new song plays
    const player = new MusicPlayer(title, artist);
    player.fetchLyrics();
}

playButton.addEventListener("click", () => {
    if (isPlaying) {
        audio.pause();
        playButton.textContent = "▶️";
    } else {
        audio.play();
        playButton.textContent = "⏸️";
    }
    isPlaying = !isPlaying;
});

nextButton.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    updateSongDetails();
});

prevButton.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    updateSongDetails();
});

audio.addEventListener("timeupdate", () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
});

progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

updateSongDetails();
