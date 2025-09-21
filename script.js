//elements to add task
const taskNameInput = document.getElementById("task-name");
const categoryInput = document.getElementById("category");
const deadlineInput = document.getElementById("deadline");
const statusInput = document.getElementById("status");
const addTaskBtn = document.getElementById("add-task-btn");
const taskListUl = document.getElementById("all-task-list");

// Arrays of Tasks
//const tasks = [];

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayAllTaskList(); // show saved tasks when page loads

// Event listeners
addTaskBtn.addEventListener("click", addTaskListAndDisplay);

// Handler functions
function addTaskListAndDisplay() {
  //Loclal variables
  const taskName = taskNameInput.value;
  const category = categoryInput.value;
  const deadline = deadlineInput.value;
  const statuses = statusInput.value;

  if (!taskName || !category || !deadline || !statuses) {
    alert("Please fill in all fields.");
    return;
  }

  console.log("Task Values", taskName, category, deadline, statuses);

  const newTask = {
    taskName,
    category,
    deadline,
    statuses,
  };

  tasks.push(newTask);
  console.log(tasks); //THIS IS FOR DEBUGGING PURPOSE ONLY

 
  displayAllTaskList();

   //storing data locally
  localStorage.setItem("tasks", JSON.stringify(tasks));


  //Good practice to clear the form once a task is added
  taskNameInput.value = "";
  categoryInput.selectedIndex = 0;
  deadlineInput.value = "";
  statusInput.selectedIndex = 0;
}

function displayAllTaskList() {
  taskListUl.innerHTML = "";

  // create today's variable
  const today = new Date().toISOString().split("T")[0];

  //new feature
  tasks.forEach((task, index) => {
    // declare a variable isoverdue and see if it's true
    const isOverdue = task.deadline < today && task.statuses !== "complete";

    const li = document.createElement("li");

    li.innerHTML = `
      ${task.taskName} | ${task.category} | ${task.deadline} |
      <select data-index="${index}" class="status-update">
        <option value="pending" ${
          task.statuses === "pending" ? "selected" : ""
        }>Pending</option>
        <option value="inprogress" ${
          task.statuses === "inprogress" ? "selected" : ""
        }>In Progress</option>
        <option value="complete" ${
          task.statuses === "complete" ? "selected" : ""
        }>Completed</option>
      </select>
     | ${isOverdue ? "<span style='color: red;'>⚠️ Overdue</span>" : ""} `;

    taskListUl.appendChild(li);
  });

  // Add event listeners to the status dropdowns
  document.querySelectorAll(".status-update").forEach((dropdown) => {
    dropdown.addEventListener("change", (e) => {
      const index = e.target.getAttribute("data-index");
      tasks[index].statuses = e.target.value;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      //console.log("Saved to localStorage:", localStorage.getItem("tasks"));
      //console.log("Saving tasks array:", tasks);

      displayAllTaskList(); // re-render to reflect changes
    });
  });
}

//elements to filter task
const statusFilter = document.getElementById("status-filter");
const categoryFilter = document.getElementById("category-filter");
const filteredTaskList = document.getElementById("filtered-task-list");

statusFilter.addEventListener("change", filterAndDisplayTask);
categoryFilter.addEventListener("change", filterAndDisplayTask);

function filterAndDisplayTask() {
  try{

  }catch{

  }finally{
    
  }
  const selectedStatus = statusFilter.value;
  const selectedCategory = categoryFilter.value;

  // Clear previous results
  filteredTaskList.innerHTML = "";

  //filter tasks by either status or category
  const myFilteredTasks = tasks.filter((task) => {
    //checck if the selected dropdown matches the status or category
    const myFilteredStatus = selectedStatus && task.statuses === selectedStatus;
    const myFilteredCategory =
      selectedCategory && task.category === selectedCategory;
    return myFilteredCategory || myFilteredStatus;
  });

  //Display filtered results
  if (myFilteredTasks.length === 0) {
    //create a new element
    const li = document.createElement("li");
    li.textContent = "No matching tasks found.";
    filteredTaskList.appendChild(li);
    //alert("No matching tasks found.");
  } else {
    myFilteredTasks.forEach((task) => {
      const li = document.createElement("li");
      li.innerHTML = ` ${task.taskName} |  ${task.category} |  ${task.deadline} |  ${task.statuses}`;
      //append the new element to the ul
      filteredTaskList.appendChild(li);
    });
  }

  console.log("filtered Task ", myFilteredTasks);
}

const clearFiltersBtn = document.getElementById("clear-filters-btn");

clearFiltersBtn.addEventListener("click", () => {
  // Reset dropdowns to default (first) option
  statusFilter.selectedIndex = 0;
  categoryFilter.selectedIndex = 0;

  // Clear filtered list
  filteredTaskList.innerHTML = "";

  // Show all tasks again
  displayAllTaskList();
});
