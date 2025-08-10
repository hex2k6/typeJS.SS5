var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getBook = function () {
        return "".concat(this.title, " - ").concat(this.author);
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.viewBooks = function () {
        if (this.books.length === 0) {
            console.log("Chưa có sách nào");
        }
        else {
            console.log("Danh sách trong thư viện: ");
            this.books.forEach(function (book, index) {
                console.log("".concat(index + 1, ". ").concat(book.getBook()));
            });
        }
    };
    return Library;
}());
var book1 = new Book("To Kill a Mockingbird", "Harper Lee");
var library = new Library();
library.addBook(book1);
library.viewBooks();
