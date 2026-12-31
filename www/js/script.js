
/* =================================
   KRUTHIKA'S WORLD
   Main JavaScript
================================= */


/* =================================
   1. ENTER APPLICATION
================================= */

function enterWorld() {

    const container =
        document.querySelector(".welcome-container");

    container.style.opacity = "0";

    setTimeout(() => {

        container.outerHTML = `

        <div class="dashboard-layout">

            <!-- SIDEBAR -->

            <aside class="sidebar">

                <h2>🌸 Kruthika's World</h2>

                <div class="sidebar-menu">

                    <button class="active"
                        onclick="showSection('home', this)">
                        🏠 Home
                    </button>

                    <button onclick="showSection('memories', this)">
                        📸 My Memories
                    </button>

                    <button onclick="showSection('planner', this)">
                        📅 Daily Planner
                    </button>

                    <button onclick="showSection('goals', this)">
                        🎯 My Goals
                    </button>

                    <button onclick="showSection('habits', this)">
                        🌱 Habit Tracker
                    </button>

                    <button onclick="showSection('learning', this)">
                        📚 Learning Corner
                    </button>

                    <button onclick="showSection('money', this)">
                        💰 Money Manager
                    </button>

                    <button onclick="showSection('journal', this)">
                        ❤️ My Journal
                    </button>

                    <button onclick="showSection('kannada', this)">
                        🎧 Kannada Messages
                    </button>

                    <button onclick="showSection('surprise', this)">
                        🎁 Special Surprise
                    </button>
                    <button onclick="showSection('backup', this)">
    🔐 Privacy & Backup
</button>

                </div>

            </aside>


            <!-- MAIN DASHBOARD -->

            <main class="dashboard-main">

                <div class="dashboard-header">

                    <div>
                        <h1>Hello, Kruthika! 👋</h1>
                        <p>Your beautiful journey continues.</p>
                    </div>

                    <div class="profile-circle">
                        🌸
                    </div>

                </div>


                <div id="dashboardContent">

                    <div class="dashboard-banner">

                        <h2>Welcome to Your World! 💜</h2>

                        <p>
                            Every day is a new opportunity.

                            Keep learning, keep growing,
                            keep smiling and make beautiful memories.
                        </p>

                    </div>


                    <h2 style="margin-bottom:20px">
                        Explore Your World ✨
                    </h2>


                    <div class="dashboard-grid">

                        <div class="dashboard-card"
                            onclick="showSection('memories')">

                            <div class="icon">📸</div>

                            <h3>My Memories</h3>

                            <p>
                                Keep your beautiful memories
                                in one place.
                            </p>

                        </div>


                        <div class="dashboard-card"
                            onclick="showSection('planner')">

                            <div class="icon">📅</div>

                            <h3>Daily Planner</h3>

                            <p>
                                Organise your day and
                                complete your tasks.
                            </p>

                        </div>


                        <div class="dashboard-card"
                            onclick="showSection('goals')">

                            <div class="icon">🎯</div>

                            <h3>My Goals</h3>

                            <p>
                                Set your dreams and
                                track your achievements.
                            </p>

                        </div>


                        <div class="dashboard-card"
                            onclick="showSection('habits')">

                            <div class="icon">🌱</div>

                            <h3>Habit Tracker</h3>

                            <p>
                                Build positive habits
                                every day.
                            </p>

                        </div>


                        <div class="dashboard-card"
                            onclick="showSection('learning')">

                            <div class="icon">📚</div>

                            <h3>Learning Corner</h3>

                            <p>
                                Save knowledge and
                                track your learning.
                            </p>

                        </div>


                        <div class="dashboard-card"
                            onclick="showSection('journal')">

                            <div class="icon">❤️</div>

                            <h3>Happiness Journal</h3>

                            <p>
                                Write down your thoughts
                                and special moments.
                            </p>

                        </div>

                    </div>

                </div>

            </main>

        </div>

        `;

        document.querySelector(".dashboard-layout")
            .style.animation = "appear 1s ease";

    }, 600);

    createCelebration();

}


/* SECTION NAVIGATION */

function showSection(section, button) {

    document.querySelectorAll(".sidebar-menu button")
        .forEach(btn => btn.classList.remove("active"));

    if (button) {
        button.classList.add("active");
    }

    const content =
        document.getElementById("dashboardContent");

    const sections = {

        memories: ["📸 My Memories",
            "Your beautiful photographs and unforgettable moments."],

        planner: ["📅 Daily Planner",
            "Organise your tasks and daily activities."],

        goals: ["🎯 My Goals",
            "Dream big, set goals and track your progress."],

        habits: ["🌱 Habit Tracker",
            "Build positive habits and celebrate consistency."],

        learning: ["📚 Learning Corner",
            "Your personal space for knowledge and learning."],

        money: ["💰 Money Manager",
            "Organise your expenses, budget and savings."],

        journal: ["❤️ Happiness Journal",
            "Write your thoughts and preserve your memories."],

        kannada: ["🎧 ಹೃದಯದ ಮಾತುಗಳು",
            "ನಿನಗಾಗಿ ಕೆಲವು ಸುಂದರವಾದ ಸ್ನೇಹದ ಮಾತುಗಳು."],

        surprise: ["🎁 Special Surprise",
            "A little surprise created specially for you."]
    };
if (section === "memories") {

    renderGallery();

    return;

}
if (section === "memories") {
    renderGallery();
    return;
}
if (section === "planner") {
    renderPlanner();
    return;
}
if (section === "goals") {
    renderGoals();
    return;
}
if (section === "habits") {
    renderHabits();
    return;
}
if (section === "learning") {
    renderLearning();
    return;
}
if (section === "money") {
    renderMoneyManager();
    return;
}
if (section === "journal") {
    renderJournal();
    return;
}
if (section === "surprise") {
    renderSurprise();
    return;
}
if (section === "backup") {
    renderBackup();
    return;
}
if (section === "kannada") {
    renderKannadaSection();
    return;
}
    if (section === "home") {
        location.reload();
        return;
    }

    const selected = sections[section];

    content.innerHTML = `

        <div class="dashboard-banner">

            <h2>${selected[0]}</h2>

            <p>${selected[1]}</p>

        </div>

        <div class="dashboard-card">

            <h3>Coming Soon ✨</h3>

            <p>
                We will develop this feature
                in the upcoming steps.
            </p>

        </div>

    `;

}
/* =================================
   2. FLOATING SPARKLES
================================= */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.className = "floating-sparkle";

    const symbols = ["✨", "🌸", "✦", "💫", "🌷"];

    sparkle.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    sparkle.style.fontSize =
        (12 + Math.random() * 20) + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 9000);

}


/* =================================
   3. AUTOMATIC SPARKLE ANIMATION
================================= */

setInterval(createSparkle, 700);


/* =================================
   4. CELEBRATION EFFECT
================================= */

function createCelebration() {

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {

            createSparkle();

        }, i * 100);

    }

}


/* =================================
   5. CONSOLE WELCOME MESSAGE
================================= */

console.log(
    "%c Welcome to Kruthika's World! ❤️ ",
    "background:#704a91;color:white;font-size:18px;padding:15px;"
);

console.log("A special digital gift made with friendship.");
