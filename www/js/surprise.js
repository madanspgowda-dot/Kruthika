function renderSurprise() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="surprise-container">

            <div class="surprise-stars">✨ 🎆 ✨</div>

            <h1>Happy New Year 2027!</h1>

            <h2>Dear Kruthika M K 🌸</h2>

            <p class="surprise-subtitle">
                A New Year, New Dreams, New Opportunities!
            </p>

            <div class="surprise-card">

                <h2>💜 A Special Wish For You</h2>

                <p>
                    May this New Year bring you endless happiness,
                    beautiful memories, new opportunities and
                    wonderful achievements.
                </p>

                <p>
                    May every dream you work towards become reality.
                    Never stop learning, smiling and believing in yourself.
                </p>

                <p>
                    Keep shining and make every day meaningful!
                </p>

                <h3>Happy New Year, My Friend! ❤️</h3>

            </div>

            <div class="surprise-card kannada-surprise">

                <h2>🌸 ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು 🌸</h2>

                <p>
                    ಪ್ರಿಯ ಸ್ನೇಹಿತೆ ಕೃತಿಕಾ,
                    ನಿನ್ನ ಜೀವನದಲ್ಲಿ ಸದಾ ಸಂತೋಷ ತುಂಬಿರಲಿ.
                    ನೀನು ಕಾಣುವ ಪ್ರತಿಯೊಂದು ಒಳ್ಳೆಯ ಕನಸೂ ನನಸಾಗಲಿ.
                    ನಿನ್ನ ಪ್ರತಿಯೊಂದು ಪ್ರಯತ್ನಕ್ಕೂ ಯಶಸ್ಸು ಸಿಗಲಿ.
                    ಸದಾ ನಗುತ್ತಾ, ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಮುಂದೆ ಸಾಗು.
                    ನಮ್ಮ ಸ್ನೇಹ ಹೀಗೆಯೇ ಸುಂದರವಾಗಿರಲಿ.
                    ಹೊಸ ವರ್ಷದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!
                </p>

            </div>

            <button
                class="surprise-button"
                onclick="revealSurprise()"
            >
                🎁 Open Your Special Surprise
            </button>

            <div id="surpriseMessage"></div>

            <button
                class="celebration-button"
                onclick="startNewYearCelebration()"
            >
                🎆 Celebrate!
            </button>

        </div>
    `;
}

function revealSurprise() {

    const message = document.getElementById("surpriseMessage");

    message.innerHTML = `
        <div class="revealed-message">

            <div style="font-size:60px;">🌷</div>

            <h2>A Little Message For You!</h2>

            <p>
                Kruthika, this little digital world is created
                to celebrate your dreams, happiness, achievements
                and beautiful memories.
            </p>

            <p>
                Always remember that you are capable of achieving
                wonderful things.
            </p>

            <h3>Stay Happy. Stay Strong. Keep Smiling! ❤️</h3>

            <h2>With Best Wishes & Friendship 🌸</h2>

        </div>
    `;

}

function startNewYearCelebration() {

    createCelebration();

    alert("🎉 Happy New Year 2027, Kruthika! 🎉");

}