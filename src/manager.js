import { Task } from "./task.js"

export class AppManager{
    constructor(storage){
        this.storage = storage
    }

    createTask(title, description, notes, dueDate, priority, projectId, isComplete){
        const newTask = new Task(crypto.randomUUID(),title, description, notes, dueDate, priority, projectId, isComplete);
        
        return this.storage.addTask(newTask);
    }

    retriveTask(taskId){
        return this.storage.getTaskById(taskId);
    }

    retriveTasks(){
        return this.storage.getTasks();
    }

    deleteTask(taskId){
        return this.storage.deleteTaskById(taskId);
    }

    updateTask(taskId, updatedFields){
        return this.storage.updateTask(taskId, updatedFields);
    }
}