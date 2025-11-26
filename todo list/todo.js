

let tableBody = document.querySelector(".tbl-body");
let trs = document.querySelectorAll(".tbl-body>tr");
let removeBtn = document.querySelectorAll(".remove");
let addBtn = document.querySelector("#addBtn");
let taskInput = document.querySelector("#taskInput");

let taskList = [
    { id: 1, task: "Kitab oxu", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 2, task: "Idman et", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 3, task: "Kodu refaktor et", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 4, task: "Email cavablandır", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 5, task: "Marketə get", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 6, task: "Proyektə baxış keç", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 7, task: "Qısa gəzinti et", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 8, task: "Yeni task əlavə et", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 9, task: "Todo app-i test et", removeBtn: createRemoveBtn(), deleted: 0 },
    { id: 10, task: "Dincəl və musiqi dinlə", removeBtn: createRemoveBtn(), deleted: 0 }
];
function createRemoveBtn() {
    let defaultRemoveBtn = document.createElement("button");
    defaultRemoveBtn.classList.add("remove");
    defaultRemoveBtn.textContent = "Remove";
    return defaultRemoveBtn;
}


function addTask() {
    taskInput = document.querySelector("#taskInput");
    taskDecsription = taskInput.value;
    if (taskDecsription && taskDecsription.length > 0) {
        tableBody.innerHTML = "";
        let maxId = 1;
        for (let i = 0; i < taskList.length; i++) {
            if (maxId <= taskList[i].id) {
                maxId = taskList[i].id + 1;
            }
        }

        let newTodo = { id: maxId, task: taskDecsription, removeBtn: createRemoveBtn(), deleted: 0 }
        if (newTodo) {
            taskList.push(newTodo);
            generateTask();
            return 1;
        }
    }
    return 0;
}


addBtn.addEventListener("click", addTask);

function generateTask() {
    tableBody.innerHTML = "";
    let filterTasks = taskList.filter(x => x.deleted == 0);

    for (let i = 0; i < filterTasks.length; i++) {
        const element = filterTasks[i];
        let tr = document.createElement("tr");
        let tdId = document.createElement("td");
        let tdTask = document.createElement("td");
        let tdAction = document.createElement("td");

        tdId.textContent = element.id;
        tdTask.textContent = element.task;
        tdAction.appendChild(element.removeBtn);

        tr.appendChild(tdId);
        tr.appendChild(tdTask);
        tr.appendChild(tdAction);

        tableBody.appendChild(tr);
    }

    addListenerForRemoveButtons();
}


function addListenerForRemoveButtons() {
    removeBtn = document.querySelectorAll(".remove");

    for (let i = 0; i < removeBtn.length; i++) {
        const btn = removeBtn[i];
        btn.addEventListener("click", removeTask)
    }
}



function removeTask(btn) {

    let removeID = btn.target.parentElement.parentElement.children[0].outerText;
    console.log(removeID);
    for (let i = 0; i < taskList.length; i++) {
        const element = taskList[i];
        if (element.id == removeID) {
            element.deleted = element.id;
        }
    }
    generateTask();
    addListenerForRemoveButtons();
}


function programRun() {
    generateTask();
    addListenerForRemoveButtons();

}

programRun();