export class NewEntity {
    id?: number;
    title: string;
    content: string;
    pais: string;

    constructor(title: string, content: string, pais: string) {
        this.title = title;
        this.content = content;
        this.pais = pais;
    }

}