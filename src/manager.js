import { Task } from "./task.js"

export class AppManager{
    constructor(storage){
        this.storage = storage
    }

    createTask(title, description, notes, dueDate, priority, projectId, isComplete){
        const newTask = new Task(crypto.randomUUID(),title, description, notes, dueDate, priority, projectId, isComplete);
        
        this.storage.addTask(newTask);
    }

    retriveTask(taskId){
        return this.storage.getTaskById(taskId);
    }

    retriveTasks(){
        return this.storage.getTasks();
    }
}