const fs = require("fs");
const FILE_PATH = "tasks.json";

const readTask = () => {
  if (!fs.existsSync(FILE_PATH)) {
    return [];
  } else {
    return JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));
  }
};

const validateTask = (task) => {
  if (task === null || typeof task !== "object" || Array.isArray(task)) {
    return "Invalid task object. It must be a non-null object.";
  }
  if (!Number.isInteger(task.id) || task.id <= 0) {
    return "Invalid task id. It must be a positive integer.";
  }
  if (
    !task.description ||
    typeof task.description !== "string" ||
    task.description.trim() === ""
  ) {
    return "Invalid task description. It must be a non-empty string.";
  }
  if (!task.status || !["todo", "in-progress", "done"].includes(task.status)) {
    return "Invalid task status. It must be one of 'todo', 'in-progress', or 'done'.";
  }
  if (
    !task.createdAt ||
    typeof task.createdAt !== "string" ||
    Number.isNaN(Date.parse(task.createdAt))
  ) {
    return "Invalid task creation date. It must be a valid date string.";
  }
  if (
    !task.updatedAt ||
    typeof task.updatedAt !== "string" ||
    Number.isNaN(Date.parse(task.updatedAt))
  ) {
    return "Invalid task update date. It must be a valid date string.";
  }
  return null; // No validation errors
};

const writeTask = (tasks) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
};

const args = process.argv.slice(2);
const [command, arg1, arg2] = args;

if (command === "add") {
  let nextId;
  if (!arg1 || arg1.trim() === "") {
    console.log("Error: Task description is required.");
    process.exit(1);
  }
  const tasks = readTask();
  if (tasks.length === 0) {
    nextId = 1;
  } else {
    nextId = Math.max(...tasks.map((t) => t.id)) + 1;
  }
  const now = new Date().toISOString();
  const newTask = {
    id: nextId,
    description: arg1.trim(),
    status: "todo",
    createdAt: now,
    updatedAt: now,
  };
  const error = validateTask(newTask);
  if (error) {
    console.log(`Error: ${error}`);
    process.exit(1);
  }
  tasks.push(newTask);
  writeTask(tasks);
  console.log(newTask.id);
} else if (command === "list") {
  const validStatuses = ["todo", "in-progress", "done"];
  if (arg1 && !validStatuses.includes(arg1)) {
    console.log(
      "error: Invalid status. It must be one of 'todo', 'in-progress', or 'done'.",
    );
    process.exit(1);
  }
  const tasks = readTask();
  const taskToDisplay = arg1 ? tasks.filter((t) => t.status === arg1) : tasks;
  if(taskToDisplay.length === 0) {
      console.log(`No tasks found${arg1 ? ` with status '${arg1}'` : ""}.`);
      process.exit(0);
    };
    taskToDisplay.forEach((task) => {
      console.log(`Task ${task.id}: ${task.description} (${task.status})`);
    });
} else if (command === "update") {
  const id = Number(arg1);
  if(!arg1 || !Number.isInteger(id) || id <= 0) {
    console.log("Error: Invalid task id. It must be a positive integer.");
    process.exit(1);
  }
  if(!arg2 || arg2.trim() === "") {
    console.log("Error.")
    process.exit(1);
  }
  const tasks = readTask();
  const index = tasks.findIndex((t) => {
    return t.id === id;
  })
  if(index === -1) {
    console.log("Error not found.");
    process.exit(1);
  }
tasks[index].description = arg2.trim();
tasks[index].updatedAt = new Date().toISOString();

const error = validateTask(tasks[index]);
if(error) {
  process.exit(1);
}
writeTask(tasks);
} else if(command === "delete") {
  const id = Number(arg1);
  if(!arg1 || !Number.isInteger(id) || id <= 0) {
    console.log("Error. Id should be a number");
    process.exit(1);
  }
  const tasks = readTask();
  const index = tasks.findIndex((t) => {
    return t.id === id;
  })
  if(index === -1) {
    console.log("Error");
    process.exit(1);
  }
  tasks.splice(index, 1);
  writeTask(tasks);
  console.log(`Task ${id} deleted.`);
} else {
  console.log("Usage: node index.js <add||list||update||delete> [args...]");
}
