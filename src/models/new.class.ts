export class New {
    id: number;
    title: string;
    content: string;
    pais: string;

    constructor(id: number, title: string, content: string, pais: string) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.pais = pais;
    }
}