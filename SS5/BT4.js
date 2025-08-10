var Vehicles = /** @class */ (function () {
    function Vehicles(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    Vehicles.prototype.display = function () {
        console.log(this.id);
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
    };
    return Vehicles;
}());
var vehicle1 = new Vehicles(1, "Toyota", 2022, "Toyota Motor Corporation");
vehicle1.display();
