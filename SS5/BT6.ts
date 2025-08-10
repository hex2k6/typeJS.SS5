// @ts-ignore
class Book{
    private title: string;
    private author: string;

    constructor(title:string, author: string){
        this.title = title;
        this.author = author;
    }

    public getBook(): string{  
        return `${this.title} - ${this.author}`
    }
}
// @ts-ignore
class Library{
    private books: Book[] = [];

    public addBook(book: Book): void{
        this.books.push(book);
    }

    public viewBooks(): void{
        if(this.books.length === 0){
            console.log("Chưa có sách nào");
        }else{
            console.log("Danh sách trong thư viện: ");
            this.books.forEach((book, index) =>{
                console.log(`${index + 1}. ${book.getBook()}`);
                
            })
        }
    }
}

let book1 = new Book("To Kill a Mockingbird", "Harper Lee");
let library = new Library();
library.addBook(book1);
library.viewBooks();