export class Storage {
    constructor(){
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    }

    addTask(task){
        this.tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(this.tasks));

        console.log(`Task with id: "${task.id}" has been successfully added`);
    }

    getTaskById(id){
        const task = this.tasks.find((task) => task.id === id);

        console.log(task === undefined ? "Task not found" : ("Task has been successfully retrieved", task));
        return task;
    }

    getTasks(){
        return this.tasks;
    }

    deleteTaskById(taskId){
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);

        if(taskIndex === -1){
            console.log("Failed to delete the task")
        } else {
            this.tasks.splice(taskIndex, 1)
            localStorage.setItem("tasks", JSON.stringify(this.tasks));
            console.log("Successfully deleted the task");
        }
    }

    updateTask(taskId, updatedFields){
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);

        if (taskIndex === -1) {
            console.log("Failed to update the task")
        } else {
            this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updatedFields}
            localStorage.setItem("tasks", JSON.stringify(this.tasks));
            console.log("Successfully updated the task");
        }
    }
}