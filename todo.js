function addToDo(){
    const input = document.getElementById("todo-input");
    const tasklist = input.value;
    if(tasklist === ""){
        alert("Please enter a task!");
        return;
    }
    const li = document.createElement("li");
    li.innerText = tasklist;
    document.getElementById("task-list").appendChild(li);
    input.value = "";
}