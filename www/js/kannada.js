const kannadaGreeting = `
ಪ್ರಿಯ ಸ್ನೇಹಿತೆ ಕೃತಿಕಾ,

ಜೀವನದಲ್ಲಿ ಒಳ್ಳೆಯ ಸ್ನೇಹಿತರು ಸಿಗುವುದು
ಒಂದು ಸುಂದರವಾದ ಉಡುಗೊರೆ.

ನಿನ್ನ ಜೀವನದಲ್ಲಿ ಸದಾ ಸಂತೋಷ ತುಂಬಿರಲಿ.

ನೀನು ಅಂದುಕೊಂಡ ಪ್ರತಿಯೊಂದು ಒಳ್ಳೆಯ ಕನಸೂ ನನಸಾಗಲಿ.

ನಿನ್ನ ಪ್ರತಿಯೊಂದು ಪ್ರಯತ್ನಕ್ಕೂ ಯಶಸ್ಸು ಸಿಗಲಿ.

ಕಷ್ಟಗಳು ಬಂದಾಗ ಧೈರ್ಯ ಕಳೆದುಕೊಳ್ಳಬೇಡ.

ನಿನ್ನ ಸಾಮರ್ಥ್ಯದ ಮೇಲೆ ನಂಬಿಕೆ ಇಡು.

ಯಾವಾಗಲೂ ನಗುತ್ತಾ ಸಂತೋಷವಾಗಿರು.

ನಮ್ಮ ಸ್ನೇಹ ಹೀಗೆಯೇ ಸದಾ ಸುಂದರವಾಗಿರಲಿ.

ನಿನ್ನ ಮುಂದಿನ ದಿನಗಳು ಯಶಸ್ಸು,
ನೆಮ್ಮದಿ ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿರಲಿ.

ಹೊಸ ವರ್ಷದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು, ಸ್ನೇಹಿತೆ!
`;

let kannadaAudio = null;


function renderKannadaSection() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="kannada-message-card">

            <div style="font-size:55px;">🌸</div>

            <h1>ಒಂದು ವಿಶೇಷ ಸಂದೇಶ</h1>

            <h3>For My Dear Friend Kruthika ❤️</h3>

            <div class="kannada-text">
                ${kannadaGreeting.replace(/\n/g, "<br>")}
            </div>

            <div class="kannada-actions">

                <button onclick="playKannada()">
                    ▶ Play Voice
                </button>

                <button onclick="pauseKannada()">
                    ⏸ Pause
                </button>

                <button onclick="resumeKannada()">
                    ▶ Resume
                </button>

                <button onclick="stopKannada()">
                    ⏹ Stop
                </button>

            </div>

            <p id="kannadaStatus">
                Press Play to hear your special message.
            </p>

            <audio id="kannadaAudio" preload="auto">
                <source src="audio/kannada-message.mp3" type="audio/mpeg">
            </audio>

        </div>
    `;

    kannadaAudio = document.getElementById("kannadaAudio");
}


// PLAY AUDIO

function playKannada() {

    if (!kannadaAudio) {
        kannadaAudio = document.getElementById("kannadaAudio");
    }

    if (!kannadaAudio) return;

    kannadaAudio.play()
        .then(() => {

            document.getElementById("kannadaStatus").innerText =
                "❤️ ಕನ್ನಡ ಸಂದೇಶವನ್ನು ಕೇಳುತ್ತಿದ್ದೀರಿ...";

        })
        .catch(error => {

            console.log("Audio Error:", error);

            document.getElementById("kannadaStatus").innerText =
                "Audio playback failed. Check your MP3 file.";

        });

    kannadaAudio.onended = function () {

        document.getElementById("kannadaStatus").innerText =
            "🌸 ಸಂದೇಶ ಮುಗಿದಿದೆ!";

    };
}


// PAUSE AUDIO

function pauseKannada() {

    if (kannadaAudio) {

        kannadaAudio.pause();

        document.getElementById("kannadaStatus").innerText =
            "⏸ ಸಂದೇಶವನ್ನು ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ.";

    }
}


// RESUME AUDIO

function resumeKannada() {

    if (kannadaAudio) {

        kannadaAudio.play();

        document.getElementById("kannadaStatus").innerText =
            "❤️ ಸಂದೇಶ ಮುಂದುವರಿಯುತ್ತಿದೆ...";

    }
}


// STOP AUDIO

function stopKannada() {

    if (kannadaAudio) {

        kannadaAudio.pause();

        kannadaAudio.currentTime = 0;

        document.getElementById("kannadaStatus").innerText =
            "⏹ ಸಂದೇಶ ನಿಲ್ಲಿಸಲಾಗಿದೆ.";

    }
}