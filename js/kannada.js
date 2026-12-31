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

let kannadaUtterance = null;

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

        </div>
    `;
}

function playKannada() {

    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support voice playback.");
        return;
    }

    window.speechSynthesis.cancel();

    kannadaUtterance = new SpeechSynthesisUtterance(
        kannadaGreeting
    );

    kannadaUtterance.lang = "kn-IN";
    kannadaUtterance.rate = 0.85;
    kannadaUtterance.pitch = 1;
    kannadaUtterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const kannadaVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("kn")
    );

    if (kannadaVoice) {
        kannadaUtterance.voice = kannadaVoice;
    }

    kannadaUtterance.onstart = function () {
        document.getElementById("kannadaStatus").innerText =
            "Playing your Kannada message ❤️";
    };

    kannadaUtterance.onend = function () {
        document.getElementById("kannadaStatus").innerText =
            "Message completed 🌸";
    };

    kannadaUtterance.onerror = function () {
        document.getElementById("kannadaStatus").innerText =
            "Voice playback failed. Try another browser or a Kannada audio recording.";
    };

    window.speechSynthesis.speak(kannadaUtterance);
}

function pauseKannada() {
    window.speechSynthesis.pause();
}

function resumeKannada() {
    window.speechSynthesis.resume();
}

function stopKannada() {
    window.speechSynthesis.cancel();

    const status = document.getElementById("kannadaStatus");

    if (status) {
        status.innerText = "Message stopped.";
    }
}