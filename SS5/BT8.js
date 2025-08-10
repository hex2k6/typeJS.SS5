var Book1 = /** @class */ (function () {
    function Book1(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    Book1.prototype.getId = function () {
        return this.id;
    };
    return Book1;
}());
var Library1 = /** @class */ (function () {
    function Library1() {
        this.books = [];
    }
    Library1.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library1.prototype.searchBookByTitle = function (keyword) {
        var lowerKeyword = keyword.toLowerCase();
        var foundBook = this.books.filter(function (book) { return book.title.toLowerCase().includes(lowerKeyword); });
        if (foundBook.length > 0) {
            console.log("Da tim thay: ");
            foundBook.forEach(function (book) {
                console.log("".concat(book.title, " - Tac gia: ").concat(book.author, " - Nam: ").concat(book.year));
            });
        }
        else {
            console.log("Khong tim thay sach co tu khoa: ", keyword);
        }
    };
    return Library1;
}());
var library1 = new Library1();
library1.addBook(new Book1(1, "java", "Nguyen van a", 2024));
library1.addBook(new Book1(2, "ts", "Nguyen van h", 2022));
library1.addBook(new Book1(3, "node", "Nguyen van b", 2026));
library1.addBook(new Book1(4, "c", "Nguyen van c", 2023));
library1.searchBookByTitle("java");
