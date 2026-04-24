import { AppManager } from "./manager.js"
import { Storage } from "./storage.js"

const appStorage = new Storage();

const appManager = new AppManager(appStorage);

// appManager.createTask("Title1", "Desc", "Notes", "Date", "priority", "projectId", "isComplete");
// appManager.createTask("Title2", "Desc", "Notes", "Date", "priority", "projectId", "isComplete");
// appManager.createTask("Title3", "Desc", "Notes", "Date", "priority", "projectId", "isComplete");

appManager.retriveTask("4e98eee6-b1fe-4cbe-a08c-911a79cea3ba");
