
let player;
let hasStarted = false;
let loopTriggered = false;

function onYouTubeIframeAPIReady() {
    player = new YT.Player("climate-video", {
        events: {
            onReady: (event) => {
                event.target.mute();
                event.target.playVideo();

                setInterval(() => {
                    const time = player.getCurrentTime();

                    // Restart at 52 seconds
                    if (time >= 52 && !loopTriggered) {
                        loopTriggered = true;
                        player.seekTo(0, true);
                        player.playVideo();
                    }

                    // Allow another restart after returning to the beginning
                    if (time < 2) {
                        loopTriggered = false;
                    }
                }, 200);
            }
        }
    });
}