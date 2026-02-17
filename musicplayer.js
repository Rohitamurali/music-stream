
class SongError extends Error {
    constructor(message) {
        super(message);
        this.name = "SongError";
    }
}

class MusicPlayer {
    constructor() {
        this.currentSong = "Shape of You - Ed Sheeran";
    }

    async fetchLyrics() {
        try {
            console.log(`Fetching lyrics for: ${this.currentSong}`);
            const lyrics = await this.getLyrics(this.currentSong);
            if (!lyrics) throw new SongError("Lyrics not found");
            console.log(`Lyrics fetched successfully:\n${lyrics}`);
        } catch (error) {
            console.error(`Error fetching lyrics: ${error.message}`);
        }
    }

    getLyrics(song) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.3) {
                    resolve(`These are the lyrics for "${song}" 🎵`);
                } else {
                    reject(new SongError("Failed to fetch lyrics due to network issue"));
                }
            }, 1000);
        });
    }
}

// Testing the MusicPlayer
const player = new MusicPlayer();
player.fetchLyrics();
