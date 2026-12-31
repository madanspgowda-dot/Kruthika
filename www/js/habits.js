let kruthikaHabits = JSON.parse(
    localStorage.getItem("kruthikaHabits")
) || [];

function renderHabits() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="habits-container">

            <h1>🌱 My Habit Tracker</h1>

            <p>Small habits create a beautiful future!</p>

            <div class="habit-form">

                <input
                    type="text"
                    id="habitInput"
                    placeholder="Enter a new habit..."
                >

                <button onclick="addHabit()">
                    + Add Habit
                </button>

            </div>

            <div class="habit-progress">
                <h3>Today's Progress</h3>

                <div class="habit-progress-bar">
                    <div id="habitProgressFill"></div>
                </div>

                <p id="habitProgressText">0% Completed</p>
            </div>

            <div id="habitList"></div>

        </div>
    `;

    displayHabits();
}

function addHabit() {

    const input = document.getElementById("habitInput");

    if (input.value.trim() === "") {
        alert("Please enter a habit!");
        return;
    }

    kruthikaHabits.push({
        id: Date.now(),
        name: input.value.trim(),
        completed: false,
        date: new Date().toDateString()
    });

    saveHabits();

    input.value = "";

    displayHabits();
}

function displayHabits() {

    const list = document.getElementById("habitList");

    if (!list) return;

    list.innerHTML = "";

    if (kruthikaHabits.length === 0) {
        list.innerHTML = "<p>No habits added yet. Start today! 🌸</p>";
        updateHabitProgress();
        return;
    }

    kruthikaHabits.forEach(habit => {

        const card = document.createElement("div");

        card.className = "habit-card";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = habit.completed;

        checkbox.onchange = function () {

            habit.completed = checkbox.checked;

            saveHabits();
            displayHabits();

        };

        const title = document.createElement("span");

        title.textContent = habit.name;

        if (habit.completed) {
            title.style.textDecoration = "line-through";
        }

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteHabit(habit.id);
        };

        card.appendChild(checkbox);
        card.appendChild(title);
        card.appendChild(deleteButton);

        list.appendChild(card);

    });

    updateHabitProgress();
}

function updateHabitProgress() {

    const total = kruthikaHabits.length;

    const completed = kruthikaHabits.filter(
        habit => habit.completed
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const fill = document.getElementById("habitProgressFill");

    const text = document.getElementById("habitProgressText");

    if (fill) {
        fill.style.width = percentage + "%";
    }

    if (text) {
        text.textContent =
            `${completed} of ${total} habits completed (${percentage}%)`;
    }

}

function deleteHabit(id) {

    kruthikaHabits = kruthikaHabits.filter(
        habit => habit.id !== id
    );

    saveHabits();

    displayHabits();
}

function saveHabits() {

    localStorage.setItem(
        "kruthikaHabits",
        JSON.stringify(kruthikaHabits)
    );

}