var rectangle = /** @class */ (function () {
    function rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    rectangle.prototype.getWidth = function () {
        return this.width;
    };
    rectangle.prototype.setwidth = function (width) {
        if (width > 0) {
            this.width = width;
        }
        else {
            console.log("Chiều rộng phải lớn hơn 0");
        }
    };
    rectangle.prototype.getHeight = function () {
        return this.height;
    };
    rectangle.prototype.setHeight = function (height) {
        if (height > 0) {
            this.height = height;
        }
        else {
            console.log("Chiều dài phải lớn hơn 0");
        }
    };
    // diện tích
    rectangle.prototype.getArea = function () {
        return this.width * this.height;
    };
    rectangle.prototype.getPerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return rectangle;
}());
var rect = new rectangle(5, 10);
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chi\u1EC1u cao: ".concat(rect.getHeight()));
console.log("Chu vi: ".concat(rect.getPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.getArea()));
