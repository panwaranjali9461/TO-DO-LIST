
const inputBox = document.getElementById('inputBox'); 
const addBtn = document.getElementById('addBtn'); 
const todolist = document.getElementById('todolist'); 
const warning = document.getElementById('warningMessage'); 

// Load tasks on page load
window.onload = () => {
  fetch("http://localhost:8080/getTask")   // ✅ matches your UserController
    .then(res => res.json())
    .then(data => {
      // LinkedHashMap → loop through values
      data.forEach(task=> {
        createTaskElement(task);
      
    });
  })
    .catch(err => console.error("Error fetching tasks:", err));
};

// Create task in DOM
function createTaskElement(task) {
  const li = document.createElement("li");

  const p = document.createElement("p");
  p.innerHTML = task.title;
  li.appendChild(p);

  const timeTag = document.createElement("small");
  timeTag.innerText = new Date().toLocaleString();
  li.appendChild(timeTag);

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = () => editTask(task.title, li);   // ✅ call backend update
  li.appendChild(editBtn);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Remove";
  deleteBtn.onclick = () => deleteTask(task.title, li);  // ✅ call backend delete
  li.appendChild(deleteBtn);

  todolist.appendChild(li);
}

// Add task 
const addTodo = () => {
  const inputText = inputBox.value.trim();
  if (inputText.length <= 0) {
    warning.innerText = "You must write something in your to-do";
    return;
  }
  warning.innerText = "";

  fetch("http://localhost:8080/addTask", {   // ✅ matches your UserController
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: inputText,
      description: inputText
    })
  })
    .then(res => res.text())
    .then(msg => {
      console.log(msg);
      createTaskElement({title:inputText,description:inputText});
      inputBox.value = "";
    })
    .catch(err => console.error("Error adding task:", err));
};

addBtn.addEventListener("click", addTodo);

// Delete task 
function deleteTask(title, li) {
  fetch(`http://localhost:8080/deleteTask/${title}`, { method: "DELETE" })
    .then(res => res.text())
    .then(msg => {
      console.log(msg);
      li.remove();
    })
    .catch(err => console.error("Error deleting task:", err));
}

// Edit task 
function editTask(oldTitle, li) {
  const newTitle = prompt("Edit your task:", oldTitle);
  if (!newTitle) return;

  fetch(`http://localhost:8080/updateTask/${oldTitle}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: newTitle,
      description: newTitle
    })
  })
    .then(res => res.text())
    .then(msg => {
      console.log(msg);
      li.querySelector("p").innerText = newTitle;
    })
    .catch(err => console.error("Error updating task:", err));
}
