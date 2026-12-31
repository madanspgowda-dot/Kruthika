let kruthikaGoals = JSON.parse(
    localStorage.getItem("kruthikaGoals")
) || [];

function renderGoals() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="goals-container">

            <h1>🎯 My Goals & Dreams</h1>

            <p>Dream big, work hard and make it happen!</p>

            <div class="goal-form">

                <input
                    type="text"
                    id="goalInput"
                    placeholder="Enter your goal..."
                >

                <input
                    type="date"
                    id="goalDate"
                >

                <button onclick="addGoal()">
                    + Add Goal
                </button>

            </div>

            <div id="goalsList"></div>

        </div>
    `;

    displayGoals();
}

function addGoal() {

    const goalInput = document.getElementById("goalInput");
    const goalDate = document.getElementById("goalDate");

    if (goalInput.value.trim() === "") {
        alert("Please enter your goal!");
        return;
    }

    kruthikaGoals.push({
        id: Date.now(),
        title: goalInput.value.trim(),
        date: goalDate.value,
        progress: 0
    });

    saveGoals();

    goalInput.value = "";
    goalDate.value = "";

    displayGoals();
}

function displayGoals() {

    const list = document.getElementById("goalsList");

    if (!list) return;

    list.innerHTML = "";

    if (kruthikaGoals.length === 0) {
        list.innerHTML = "<p>No goals yet. Start dreaming! ✨</p>";
        return;
    }

    kruthikaGoals.forEach(goal => {

        const card = document.createElement("div");
        card.className = "goal-card";

        const title = document.createElement("h3");
        title.textContent = "🌟 " + goal.title;

        const date = document.createElement("p");
        date.textContent = "Target Date: " + (goal.date || "Not selected");

        const progress = document.createElement("input");
        progress.type = "range";
        progress.min = 0;
        progress.max = 100;
        progress.value = goal.progress;

        const percentage = document.createElement("p");
        percentage.textContent = goal.progress + "% Completed";

        progress.oninput = function () {

            goal.progress = Number(this.value);

            percentage.textContent =
                goal.progress + "% Completed";

            saveGoals();

        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Goal";

        deleteButton.onclick = function () {
            deleteGoal(goal.id);
        };

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(progress);
        card.appendChild(percentage);
        card.appendChild(deleteButton);

        list.appendChild(card);

    });
}

function deleteGoal(id) {

    kruthikaGoals = kruthikaGoals.filter(
        goal => goal.id !== id
    );

    saveGoals();
    displayGoals();
}

function saveGoals() {

    localStorage.setItem(
        "kruthikaGoals",
        JSON.stringify(kruthikaGoals)
    );

}