let learningTopics = JSON.parse(
    localStorage.getItem("kruthikaLearning")
) || [];

function renderLearning() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="learning-container">

            <h1>📚 My Learning Corner</h1>

            <p>Learn something new every day!</p>

            <div class="learning-form">

                <input
                    type="text"
                    id="learningTitle"
                    placeholder="Enter topic name..."
                >

                <select id="learningCategory">
                    <option value="Technology">Technology</option>
                    <option value="Programming">Programming</option>
                    <option value="Personal Development">Personal Development</option>
                    <option value="Education">Education</option>
                    <option value="Other">Other</option>
                </select>

                <textarea
                    id="learningNotes"
                    placeholder="Write your learning notes..."
                ></textarea>

                <button onclick="addLearningTopic()">
                    + Save Topic
                </button>

            </div>

            <div id="learningList"></div>

        </div>
    `;

    displayLearningTopics();
}

function addLearningTopic() {

    const title = document.getElementById("learningTitle");
    const category = document.getElementById("learningCategory");
    const notes = document.getElementById("learningNotes");

    if (title.value.trim() === "") {
        alert("Please enter a topic!");
        return;
    }

    learningTopics.push({
        id: Date.now(),
        title: title.value.trim(),
        category: category.value,
        notes: notes.value.trim(),
        completed: false
    });

    saveLearning();

    title.value = "";
    notes.value = "";

    displayLearningTopics();
}

function displayLearningTopics() {

    const list = document.getElementById("learningList");

    if (!list) return;

    list.innerHTML = "";

    if (learningTopics.length === 0) {
        list.innerHTML = "<p>No topics saved yet. Start learning! 🌱</p>";
        return;
    }

    learningTopics.forEach(topic => {

        const card = document.createElement("div");

        card.className = "learning-card";

        const heading = document.createElement("h3");
        heading.textContent = "📖 " + topic.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + topic.category;

        const notes = document.createElement("p");
        notes.textContent = topic.notes || "No notes added.";

        const status = document.createElement("p");
        status.textContent = topic.completed
            ? "✅ Completed"
            : "📌 In Progress";

        const completeButton = document.createElement("button");

        completeButton.textContent = topic.completed
            ? "Mark Incomplete"
            : "Mark Completed";

        completeButton.onclick = function () {

            topic.completed = !topic.completed;

            saveLearning();
            displayLearningTopics();

        };

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteLearningTopic(topic.id);
        };

        card.appendChild(heading);
        card.appendChild(category);
        card.appendChild(notes);
        card.appendChild(status);
        card.appendChild(completeButton);
        card.appendChild(deleteButton);

        list.appendChild(card);

    });
}

function deleteLearningTopic(id) {

    learningTopics = learningTopics.filter(
        topic => topic.id !== id
    );

    saveLearning();
    displayLearningTopics();
}

function saveLearning() {

    localStorage.setItem(
        "kruthikaLearning",
        JSON.stringify(learningTopics)
    );

}