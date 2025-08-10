var Employ = /** @class */ (function () {
    function Employ(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    Employ.prototype.printInfo = function () {
        console.log(this.name);
        console.log(this.company);
        console.log(this.phone);
    };
    return Employ;
}());
var emp = new Employ("John Doe", "Tech Corp", 1234567890);
emp.printInfo();
