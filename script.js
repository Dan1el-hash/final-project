alert("JS подключен!");
document.addEventListener("DOMContentLoaded", () => {

    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    const filterButtons = document.querySelectorAll("[data-filter]");

    let tasks = [];
    let currentFilter = "all";

    addBtn.addEventListener("click", addTask);

    function addTask() {

        const text = taskInput.value.trim();

        if (text === "") {
            alert("Введите задачу!");
            return;
        }

        tasks.push({
            id: Date.now(),
            text: text,
            completed: false
        });

        taskInput.value = "";

        renderTasks();
    }

    function renderTasks() {

        taskList.innerHTML = "";

        let filteredTasks = tasks;

        if (currentFilter === "active") {
            filteredTasks = tasks.filter(task => !task.completed);
        }

        if (currentFilter === "completed") {
            filteredTasks = tasks.filter(task => task.completed);
        }

        filteredTasks.forEach(task => {

            const li = document.createElement("li");
            li.className = "task";

            if (task.completed) {
                li.classList.add("completed");
            }

            li.innerHTML = `
                <span>${task.text}</span>

                <div class="actions">
                    <button class="complete-btn">ок</button>
                    <button class="edit-btn">trans</button>
                    <button class="delete-btn">del</button>
                </div>
            `;

            li.querySelector(".complete-btn")
                .addEventListener("click", () => {
                    task.completed = !task.completed;
                    renderTasks();
                });

            li.querySelector(".edit-btn")
                .addEventListener("click", () => {

                    const newText = prompt(
                        "Измените задачу:",
                        task.text
                    );

                    if (newText && newText.trim()) {
                        task.text = newText.trim();
                        renderTasks();
                    }
                });

            li.querySelector(".delete-btn")
                .addEventListener("click", () => {

                    tasks = tasks.filter(
                        t => t.id !== task.id
                    );

                    renderTasks();
                });

            taskList.appendChild(li);
        });
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            currentFilter = button.dataset.filter;

            renderTasks();
        });

    });

});