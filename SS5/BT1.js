var Xe = /** @class */ (function () {
    function Xe(name, years, cty) {
        this.name = name;
        this.years = years;
        this.company = this.company;
    }
    Xe.prototype.displayInfor = function () {
        console.log("Ten xe: ".concat(this.name, ", So nam: ").concat(this.years, ", Hang: ").concat(this.company));
    };
    return Xe;
}());
var xe1 = new Xe("Mercedes", 2025, "Mercedes-Benz");
var xe2 = new Xe("BMW", 2023, "BMW AG");
xe1.displayInfor();
xe2.displayInfor();
