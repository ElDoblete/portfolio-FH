
const videoCards = document.querySelectorAll(".video-card");

const player = document.getElementById("floating-player");
const iframe = document.getElementById("youtube-player");

const closeButton = document.getElementById("close-player");
const minimizeButton = document.getElementById("minimize-player");

const playerTitle = document.getElementById("player-title");

videoCards.forEach(card => {

    card.addEventListener("click", () => {

        const videoId = card.dataset.videoId;
        const title = card.querySelector("h2").textContent;

        iframe.src = videoId;

        playerTitle.textContent = title;

        player.classList.add("active");

        player.classList.remove("minimized");

        document.body.style.overflow = 'hidden';

    });

});

closeButton.addEventListener("click", () => {

    player.classList.remove("active");
    player.classList.remove("minimized");
    document.body.style.overflow = '';

    iframe.src = "";
});