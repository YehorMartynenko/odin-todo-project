export class Storage {
    constructor(){
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    }

    addTask(task){
        this.tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    getTaskById(id){
        const task = this.tasks.find((task) => task.id === id);
        console.log(task);
        return task;
    }

    getTasks(){
        return this.tasks;
    }
}