const form = document.getElementById("tasks__form");
const input = form.querySelector("input");
const tasksList = document.getElementById("tasks__list");

function taskAdd() {
    const taskText = input.value.trim();

    if (taskText === "") {
        return null;
    }

    const container = document.createElement("div");
    container.className = 'task';

    const parElement = document.createElement("div");
    const parLink = document.createElement("a");

    parElement.textContent = input.value;
    parLink.innerHTML = "&times;";

    parElement.className = "task__title";
    parLink.className = "task__remove";

    parLink.setAttribute("href", "#");

    parLink.addEventListener("click", function(event) {
        event.preventDefault();

        container.remove();
    })

    container.append(parElement, parLink);

    return container;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const newTask = taskAdd();
    if(newTask) {
        tasksList.appendChild(newTask);

        input.value = '';
    };
});

input.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        event.preventDefault();
        
        const newTask = taskAdd();

        if(newTask) {
            tasksList.appendChild(newTask);

            input.value = '';
        };
    };
});