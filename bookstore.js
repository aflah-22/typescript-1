var Book = /** @class */ (function () {
    function Book(title, author, price, quantityAvailable) {
        this.title = title;
        this.author = author;
        this.price = price;
        this.quantityAvailable = quantityAvailable;
    }
    return Book;
}());
var books = [
    new Book("The Alchemist", "Paulo Coelho", 350, 10),
    new Book("Atomic Habits", "James Clear", 450, 5),
    new Book("Rich Dad Poor Dad", "Robert Kiyosaki", 400, 7)
];
var bookDetails = [
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        publicationYear: 1988
    },
    {
        title: "Atomic Habits",
        author: "James Clear"
    }
];
console.log("Book List:");
console.log(books);
console.log("Book Details:");
console.log(bookDetails);
