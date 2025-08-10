class Xe{
    name: string;
    years: number;
    company: string;
    constructor(name: string, years: number, cty: string) {
        this.name = name;
        this.years = years;
        this.company = this.company;
    }   
    displayInfor(): void {
        console.log(`Ten xe: ${this.name}, So nam: ${this.years}, Hang: ${this.company}`);
    }   
}
const xe1 = new Xe("Mercedes", 2025, "Mercedes-Benz");
const xe2 = new Xe("BMW", 2023, "BMW AG");

xe1.displayInfor();
xe2.displayInfor();