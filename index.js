document.addEventListener("DOMContentLoaded", function () {
    const musicCards = document.querySelectorAll(".music-card");
    const audio = new Audio(); 
    let isPlaying = false;

    const songs = [
        "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    ];

    musicCards.forEach((card, index) => {
        card.addEventListener("click", () => {
            if (audio.src !== songs[index]) {
                audio.src = songs[index]; 
                audio.play();
                isPlaying = true;
            } else {
                if (isPlaying) {
                    audio.pause();
                    isPlaying = false;
                } else {
                    audio.play();
                    isPlaying = true;
                }
            }
        });
    });
});
function createVolumeController(){
    let volume=50;
    return
}











