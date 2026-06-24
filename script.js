let task = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTask(){
    let output = "";
    for(let i=0; i<task.length; i++){
        output += i+1 + ") " + task[i]  + "<button onclick='editThis("+ i +")'>[Edit]</button>" + "<button onclick='deleteThis("+ i +")'>[Delete]</button>" + "<br>";
    }
    document.getElementById("demo3").innerHTML = "Total no. of tasks: " + task.length;
    if(task.length === 0){
        document.getElementById("demo2").innerHTML = "No remaining tasks!";
        return;
    }else{
        document.getElementById("demo2").innerHTML = "Your task is: " + "<br>" + output;
    }
    }

function saveData(){
    localStorage.setItem("tasks", JSON.stringify(task));
}


function addTask(){
    let value = document.getElementById("text").value;
    if(value.trim() === ""){
        document.getElementById("demo1").innerHTML = "First enter your task!";
        return; 
    }
    document.getElementById("demo1").innerHTML = "";
    task.push(value);
    saveData();
    document.getElementById("text").value = "";
    renderTask();
}

function deleteTask(){
    if(task.length === 0){
        document.getElementById("demo1").innerHTML = "There is not any task!";
        return; 
    }
    task.pop();
    saveData();
    renderTask();
}

function deleteThis(i){
    task.splice(i, 1);
    saveData();
    renderTask();
}

function deleteAll(){
    if(task.length === 0){
        document.getElementById("demo1").innerHTML = "There is not any task!";
        return; 
    }
    task.length = 0;
    saveData();
        document.getElementById("demo2").innerHTML = "No remaining tasks!";
    document.getElementById("demo3").innerHTML = "Total no. of tasks: " + task.length;
    
}

function editThis(i){
    document.getElementById("text").value = task[i];
    task.splice(i, 1);
    saveData();
    let output = "";
    for(let i=0; i<task.length; i++){
        output += i+1 + ") " + task[i] + "<button onclick='editThis("+ i +")'>[Edit]</button>" + "<button onclick='deleteThis("+ i +")'>[Delete]</button>" + "<br>";
    }
    document.getElementById("demo2").innerHTML = "Your task is: " + "<br>" + output;
}

renderTask();