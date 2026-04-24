export class Task {
    constructor(id, title = "No title", description, notes, dueDate, priority, projectId, isComplete = false){
        this.id = id;
        this.title = title;
        this.description = description;
        this.notes = notes;
        this.dueDate = dueDate;
        this.projectId = projectId;
        this.priority = priority;
        this.isComplete = isComplete;
    }
}