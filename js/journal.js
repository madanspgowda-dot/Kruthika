let journalEntries = JSON.parse(
    localStorage.getItem("kruthikaJournal")
) || [];

function renderJournal() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="journal-container">

            <h1>📔 My Happiness Journal</h1>

            <p>A little space for thoughts, feelings and beautiful memories.</p>

            <div class="journal-form">

                <h2>✨ Write About Your Day</h2>

                <input
                    type="text"
                    id="journalTitle"
                    placeholder="Give your day a title..."
                >

                <input
                    type="date"
                    id="journalDate"
                >

                <select id="journalMood">
                    <option value="😊 Happy">😊 Happy</option>
                    <option value="🥰 Excited">🥰 Excited</option>
                    <option value="😌 Peaceful">😌 Peaceful</option>
                    <option value="😔 Sad">😔 Sad</option>
                    <option value="😐 Normal">😐 Normal</option>
                </select>

                <textarea
                    id="journalThoughts"
                    placeholder="Write your thoughts and experiences..."
                ></textarea>

                <textarea
                    id="journalGratitude"
                    placeholder="Today I am grateful for..."
                ></textarea>

                <button onclick="saveJournalEntry()">
                    💾 Save My Memory
                </button>

            </div>

            <h2 class="journal-heading">🌸 My Previous Memories</h2>

            <div id="journalList"></div>

        </div>
    `;

    document.getElementById("journalDate").value =
        new Date().toISOString().split("T")[0];

    displayJournalEntries();
}

function saveJournalEntry() {

    const title = document.getElementById("journalTitle").value.trim();

    const date = document.getElementById("journalDate").value;

    const mood = document.getElementById("journalMood").value;

    const thoughts = document.getElementById("journalThoughts").value.trim();

    const gratitude = document.getElementById("journalGratitude").value.trim();

    if (!title || !thoughts) {
        alert("Please enter a title and write something about your day!");
        return;
    }

    if (!date) {
        alert("Please select a date!");
        return;
    }

    journalEntries.unshift({
        id: Date.now(),
        title,
        date,
        mood,
        thoughts,
        gratitude
    });

    localStorage.setItem(
        "kruthikaJournal",
        JSON.stringify(journalEntries)
    );

    alert("Your beautiful memory has been saved! 🌸");

    renderJournal();
}

function displayJournalEntries() {

    const list = document.getElementById("journalList");

    if (!list) return;

    list.innerHTML = "";

    if (journalEntries.length === 0) {
        list.innerHTML =
            "<p>No memories saved yet. Start writing your first memory! ❤️</p>";
        return;
    }

    journalEntries.forEach(entry => {

        const card = document.createElement("div");

        card.className = "journal-card";

        const title = document.createElement("h3");
        title.textContent = "📖 " + entry.title;

        const date = document.createElement("p");
        date.textContent = "📅 " + entry.date;

        const mood = document.createElement("p");
        mood.textContent = "Mood: " + entry.mood;

        const thoughts = document.createElement("p");
        thoughts.textContent = entry.thoughts;

        const gratitude = document.createElement("p");
        gratitude.textContent =
            "Grateful for: " + (entry.gratitude || "Not added");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Memory";

        deleteButton.onclick = function () {
            deleteJournalEntry(entry.id);
        };

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(mood);
        card.appendChild(thoughts);
        card.appendChild(gratitude);
        card.appendChild(deleteButton);

        list.appendChild(card);

    });
}

function deleteJournalEntry(id) {

    if (!confirm("Are you sure you want to delete this memory?")) {
        return;
    }

    journalEntries = journalEntries.filter(
        entry => entry.id !== id
    );

    localStorage.setItem(
        "kruthikaJournal",
        JSON.stringify(journalEntries)
    );

    displayJournalEntries();
}