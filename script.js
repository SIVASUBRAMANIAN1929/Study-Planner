var tasks = [];

function addTask() {

    var input = document.getElementById("taskInput");
    var taskName = input.value;

    if (taskName == "") {
        alert("Please enter a task");
        return;
    }
    var task = {
        name: taskName,
        completed: false
    };
    tasks.push(task);
    input.value = "";
    showTasks();
}

function showTasks() {

    var list = document.getElementById("taskList");

    list.innerHTML = "";

    var completedCount = 0;

    for (var i = 0; i < tasks.length; i++) {

        var li = document.createElement("li");

        var span = document.createElement("span");

        span.innerText = tasks[i].name;

        if (tasks[i].completed == true) {
            span.className = "done";
            completedCount++;
        }

        var doneButton = document.createElement("button");

        doneButton.innerText = "Done";

        doneButton.onclick = function(index) {
            return function() {
                tasks[index].completed = true;
                showTasks();
            };
        }(i);

        var deleteButton = document.createElement("button");

        deleteButton.innerText = "Delete";

        deleteButton.onclick = function(index) {
            return function() {
                tasks.splice(index, 1);
                showTasks();
            };
        }(i);

        li.appendChild(span);
        li.appendChild(doneButton);
        li.appendChild(deleteButton);

        list.appendChild(li);
    }

    document.getElementById("total").innerText = tasks.length;

    document.getElementById("completed").innerText = completedCount;

    document.getElementById("pending").innerText =
        tasks.length - completedCount;
}