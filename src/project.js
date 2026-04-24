export class Project {
    constructor(id, title = "No title", description, notes){
        this.id = id;
        this.title = title;
        this.description = description;
        this.notes = notes;
    }
}