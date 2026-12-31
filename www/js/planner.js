let plannerTasks = JSON.parse(
    localStorage.getItem("kruthikaTasks")
) || [];

function renderPlanner() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="planner-container">

            <h1>📅 My Daily Planner</h1>

            <p>Plan your day. Make every moment count!</p>

            <div class="planner-form">

                <input
                    type="text"
                    id="taskInput"
                    placeholder="Enter your task..."
                >

                <input
                    type="date"
                    id="taskDate"
                >

                <select id="taskPriority">
                    <option value="Normal">Normal Priority</option>
                    <option value="High">High Priority</option>
                    <option value="Low">Low Priority</option>
                </select>

                <button onclick="addPlannerTask()">
                    + Add Task
                </button>

            </div>

            <div class="planner-list" id="plannerList"></div>

        </div>
    `;

    displayPlannerTasks();
}

function addPlannerTask() {

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskPriority = document.getElementById("taskPriority");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    plannerTasks.push({
        id: Date.now(),
        task: taskInput.value.trim(),
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    });

    savePlannerTasks();

    taskInput.value = "";
    taskDate.value = "";

    displayPlannerTasks();
}

function displayPlannerTasks() {

    const list = document.getElementById("plannerList");

    if (!list) return;

    list.innerHTML = "";

    if (plannerTasks.length === 0) {
        list.innerHTML = "<p>No tasks added yet. Start planning! 🌸</p>";
        return;
    }

    plannerTasks.forEach((item) => {

        const taskCard = document.createElement("div");

        taskCard.className = "planner-task";

        const taskInfo = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.task;

        if (item.completed) {
            title.style.textDecoration = "line-through";
        }

        const details = document.createElement("p");

        details.textContent =
            `Date: ${item.date || "Not selected"} | Priority: ${item.priority}`;

        taskInfo.appendChild(title);
        taskInfo.appendChild(details);

        const completeButton = document.createElement("button");

        completeButton.textContent =
            item.completed ? "Undo" : "Complete";

        completeButton.onclick = () => togglePlannerTask(item.id);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = () => deletePlannerTask(item.id);

        taskCard.appendChild(taskInfo);
        taskCard.appendChild(completeButton);
        taskCard.appendChild(deleteButton);

        list.appendChild(taskCard);

    });
}

function togglePlannerTask(id) {

    plannerTasks = plannerTasks.map(item => {

        if (item.id === id) {
            return {
                ...item,
                completed: !item.completed
            };
        }

        return item;

    });

    savePlannerTasks();
    displayPlannerTasks();
}

function deletePlannerTask(id) {

    plannerTasks = plannerTasks.filter(item => item.id !== id);

    savePlannerTasks();
    displayPlannerTasks();
}

function savePlannerTasks() {

    localStorage.setItem(
        "kruthikaTasks",
        JSON.stringify(plannerTasks)
    );

}