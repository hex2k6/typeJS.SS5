class Student{
    id: number;
    age: number;
    email: string;
    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    displayInfor(): void {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}

const student1 = new Student(1, 20,"SV1@gmail.com");
const student2 = new Student(2, 22,"SV2@gmail.com");

student1.displayInfor();
student2.displayInfor(); 