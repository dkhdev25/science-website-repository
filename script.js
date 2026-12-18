let player;
let solutionsPlayer;

let hasStarted = false;
let loopTriggered = false;
let solutionsLoopTriggered = false;

function onYouTubeIframeAPIReady() {

    // Main climate change video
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

    // Climate solutions video
    solutionsPlayer = new YT.Player("solutions-video", {
        events: {
            onReady: (event) => {
                event.target.mute();
                event.target.playVideo();

                setInterval(() => {
                    const time = solutionsPlayer.getCurrentTime();

                    // Restart at 42 seconds
                    if (time >= 42 && !solutionsLoopTriggered) {
                        solutionsLoopTriggered = true;
                        solutionsPlayer.seekTo(0, true);
                        solutionsPlayer.playVideo();
                    }

                    // Allow another restart after returning to the beginning
                    if (time < 2) {
                        solutionsLoopTriggered = false;
                    }
                }, 200);
            }
        }
    });
}