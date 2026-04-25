import { AppManager } from "./manager.js"
import { Storage } from "./storage.js"

const appStorage = new Storage();

const appManager = new AppManager(appStorage);

// appManager.addProject({ title: "School", description: "School related todos" });
// appManager.addProject({title: "Self-improvement", notes: "some notes"});
// appManager.addProject({title: "Hobbies" });

// appManager.addTask({  });
// appManager.addTask({ title: "Do homework", projectId: "cbf628d9-18c0-4fb2-ba76-5b21fe3b1aa9" });
// appManager.addTask({ title: "Return book to the library", projectId: "cbf628d9-18c0-4fb2-ba76-5b21fe3b1aa9" });
// appManager.addTask({ title: "Do workout", projectId: "20e7fb46-40ef-49db-91d1-18c1dc079ca1" });

// appManager.retriveAllTasksByProjectId("20e7fb46-40ef-49db-91d1-18c1dc079ca1");

appManager.deleteTask("2ee18330-cc70-4aea-a27c-a1592f0bb8dc");

