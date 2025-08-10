var Books = /** @class */ (function () {
    function Books(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    Books.prototype.getBook = function () {
        return "".concat(this.id, " - ").concat(this.title, " - ").concat(this.author);
    };
    Books.prototype.getId = function () {
        return this.id;
    };
    Books.prototype.updateId = function (newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
    };
    return Books;
}());
var Librarys = /** @class */ (function () {
    function Librarys() {
        this.books = [];
    }
    Librarys.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Librarys.prototype.viewBook = function () {
        if (this.books.length === 0) {
            console.log("Chưa có sách");
        }
        else {
            console.log("Danh sách sách: ");
            this.books.forEach(function (book) { return console.log(book.getBook()); });
        }
    };
    Librarys.prototype.updateByid = function (id, newTitle, newAuthor) {
        var found = false;
        for (var _i = 0, _a = this.books; _i < _a.length; _i++) {
            var i = _a[_i];
            if (i.getId() === id) {
                i.updateId(newTitle, newAuthor);
                found = true;
                console.log("\u0110\u00E3 c\u1EADp nh\u1EADt");
                break;
            }
        }
        if (!found) {
            console.log("Khong tìm thấy sách");
        }
    };
    return Librarys;
}());
var books1 = new Books(1, "Node", "Học Node");
var librarys = new Librarys();
librarys.addBook(books1);
librarys.viewBook();
// cập nhật
librarys.updateByid(3, "Node", "Cập nhật");
console.log("Sau khi cập nhật");
librarys.viewBook();
