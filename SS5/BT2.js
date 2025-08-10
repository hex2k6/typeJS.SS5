var Student = /** @class */ (function () {
    function Student(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    Student.prototype.displayInfor = function () {
        console.log("ID: ".concat(this.id, ", Age: ").concat(this.age, ", Email: ").concat(this.email));
    };
    return Student;
}());
var student1 = new Student(1, 20, "SV1@gmail.com");
var student2 = new Student(2, 22, "SV2@gmail.com");
student1.displayInfor();
student2.displayInfor();
