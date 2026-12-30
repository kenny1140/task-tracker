# ✅ Task Tracker CLI

A lightweight, zero-dependency Command-Line Interface (CLI) application built with Node.js to add, update, delete, and track tasks directly from the terminal using a local JSON file, created as part of my [roadmap.sh](https://roadmap.sh/) practice projects.

🔗 **Project Reference:** [https://roadmap.sh/projects/task-tracker](https://roadmap.sh/projects/task-tracker)

---

## ✨ Features

* **CRUD Operations:** Add, update, and delete tasks via positional CLI arguments.
* **Status Management:** Mark tasks as `todo`, `in-progress`, or `done`.
* **Filtered Views:** List all tasks, or filter specifically by `done`, `todo` (not done), or `in-progress`.
* **Persistent JSON Storage:** Automatically initializes and updates a local `tasks.json` file using Node's native `fs` module—no external libraries required.

---

## 🛠️ Tech Stack

* **Node.js (ES6+)** — CLI argument parsing (`process.argv`), native File System (`fs`), and JSON serialization (`index.js`)

---

## 🚀 Usage

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/kenny1140/task-tracker.git](https://github.com/kenny1140/task-tracker.git)
   cd task-tracker