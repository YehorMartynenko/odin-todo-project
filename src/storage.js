export class Storage {
    constructor(){
        this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        this.projects = JSON.parse(localStorage.getItem("projects")) || [];
    }

    addTask(task){
        try{
            this.tasks.push(task);
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
            return task;
        } catch (error){
            console.error("Storage error: failed to save the task", error);
            return null;
        }
    }

    getTask(taskId){
        return this.tasks.find((task) => task.id === taskId);
    }

    getAllTasks(){
        return this.tasks;
    }

    getElementIndex(id, arr) {
        return arr.findIndex((el) => el.id === id);
    }

    deleteTask(taskId){
        const taskIndex = this.getElementIndex(taskId, this.tasks);

        if(taskIndex === -1) return false;

        this.tasks.splice(taskIndex, 1)
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
        return true
    }

    updateTask(taskId, updatedFields){
        const taskIndex = this.getElementIndex(taskId, this.tasks);

        if (taskIndex === -1) return false;

        this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updatedFields }
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
        return this.tasks[taskIndex];
    }

    addProject(project) {
        try{
            this.projects.push(project);
            localStorage.setItem('projects', JSON.stringify(this.projects));
            return project;
        } catch (error) {
            console.error("Storage error: failed to save the project", error);
            return null;
        }
    }

    getProject(projectId) {
        const project = this.projects.find((project) => project.id === projectId);

        console.log(project === undefined ? "Project not found" : ("Project has been successfully retrieved", project));
        return project;
    }

    getAllProjects() {
        return this.projects;
    }

    deleteProject(projectId) {
        const projectIndex = this.getElementIndex(projectId, this.projects);

        if (projectIndex === -1) return false;

        this.projects.splice(projectIndex, 1)
        localStorage.setItem("projects", JSON.stringify(this.projects));
        return true;
    }

    updateProject(projectId, updatedFields) {
        const projectIndex = this.getElementIndex(projectId, this.projects);

        if (projectIndex === -1) return false;

        this.projects[projectIndex] = { ...this.projects[projectIndex], ...updatedFields }
        localStorage.setItem("projects", JSON.stringify(this.projects));
        return this.projects[projectIndex];
    }
}