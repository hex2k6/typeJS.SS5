class Employ{
    public name: string;
    protected company: string;
    private phone: number;

    constructor(name: string, company: string, phone: number){
        this.name=name;
        this.company=company;
        this.phone=phone;
    }

    printInfo(): void{
        console.log(this.name);
        console.log(this.company);
        console.log(this.phone);
    }
}

const Employinfor = new Employ("John Doe", "Tech Corp", 1234567890);
Employinfor.printInfo();