
// Opening screen and background music

const intro = document.getElementById("intro");
const music = document.getElementById("music");

intro.addEventListener("click", function () {

    // Hide the opening screen
    intro.classList.add("hidden");

    // Start the background music
    music.play().catch(function (error) {
        console.log("Music couldn't start:", error);
    });

});

