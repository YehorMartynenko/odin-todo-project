import { AppManager } from "./manager.js"
import { Storage } from "./storage.js"

const appStorage = new Storage();

const appManager = new AppManager(appStorage);

// appManager.createTask("Title1", "Desc", "Notes", "Date", "priority", "projectId", "isComplete");
// appManager.createTask("Title2", "Desc", "Notes", "Date", "priority", "projectId", "isComplete");
// appManager.createTask("Title3", "Desc", "Notes", "Date", "priority", "projectId", "isComplete");

// appManager.retriveTask("b54086b0-fb7d-4fc9-83d1-5ba6c72075a2");
// appManager.deleteTask("b54086b0-fb7d-4fc9-83d1-5ba6c72075a2");

// appManager.updateTask("12057ea5-283f-4c09-abea-e1f2f5d93b9c", {title: "NewTitle"});