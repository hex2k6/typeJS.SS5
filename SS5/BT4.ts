class Vehicles{
    readonly id: number;
    public name: string;
    protected year: number;
    private company: string;

    constructor(id:number, name: string, year: number, company: string){
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    display():void{
        console.log(this.id);
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
    }
}

const vehicle1 = new Vehicles(1, "Toyota", 2022, "Toyota Motor Corporation");

vehicle1.display();