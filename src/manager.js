import { Task } from "./task.js"
import { Project } from "./project.js"
export class AppManager{
    constructor(storage){
        this.storage = storage
    }

    addTask({ title, description, notes, dueDate, priority, projectId, isComplete }){
        const newTask = new Task(
            crypto.randomUUID(), 
            title, 
            description, 
            notes, 
            dueDate, 
            priority, 
            projectId, 
            isComplete
        );
        
        const savedTask = this.storage.addTask(newTask);
        if(savedTask){
            console.log(`Success: the task "${savedTask.id}" has been created successfully`);
            return savedTask;
        } else {
            return null;
        }
    }

    getTask(taskId){
        const retrievedTask = this.storage.getTask(taskId);
        if(!retrievedTask) {
            console.warn(`Task ${taskId} not found`);
        }
        return retrievedTask;
    }

    getAllTasks(){
        return this.storage.getAllTasks();
    }

    deleteTask(taskId){
        const isDeleted = this.storage.deleteTask(taskId);

        if(isDeleted){
            console.log(`Task with id ${taskId} have been successfully deleted`);
            return true;
        } else {
            console.warn(`Failed deletion: task with id ${taskId} not found.`)
            return false;
        }
    }

    updateTask(taskId, updatedFields){
        return this.storage.updateTask(taskId, updatedFields);
    }

    addProject({ title, description, notes }){
        const newProject = new Project(
            crypto.randomUUID(), 
            title, 
            description, 
            notes
        );

        const savedProject = this.storage.addProject(newProject);
        if (savedProject) {
            console.log(`Success: the project "${savedProject.id}" has been created successfully`);
            return savedProject;
        } else {
            return null;
        }
    }

    getProject(projectId){
        const retrievedProject = this.storage.getProject(projectId);
        if (!retrievedProject) {
            console.warn(`Project ${projectId} not found`);
        }
        return retrievedProject;
    }

    getAllProjects(){
        return this.storage.getAllProjects();
    }

    deleteProject(projectId){
        const projectTasks = this.retriveAllTasksByProjectId(projectId);
        projectTasks.forEach(task => {
            this.updateTask(task.id, { projectId: undefined });
        }); 
        return this.storage.deleteProject(projectId);
    }

    updateProject(projectId, updatedFields) {
        return this.storage.updateProject(projectId, updatedFields);
    }

    retriveAllTasksByProjectId(projectId){
        const tasks = this.getAllTasks();
        const projectTasks = tasks.filter((task) => task.projectId === projectId);

        console.log(`Project id: ${projectId}`);
        projectTasks.forEach((task, index) => {
            console.log(`Task #${index+1}: ${task.title}`);
        })
        return projectTasks;
    }
}