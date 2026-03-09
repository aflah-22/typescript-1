type BookData = {
  title: string;
  author: string;
  publicationYear?: number;
};

class Book {
  title: string;
  author: string;
  price: number;
  quantityAvailable: number;

  constructor(title: string, author: string, price: number, quantityAvailable: number) {
    this.title = title;
    this.author = author;
    this.price = price;
    this.quantityAvailable = quantityAvailable;
  }
}

const books: Book[] = [
  new Book("The Alchemist", "Paulo Coelho", 350, 10),
  new Book("Atomic Habits", "James Clear", 450, 5),
  new Book("Rich Dad Poor Dad", "Robert Kiyosaki", 400, 7)
];

const bookDetails: BookData[] = [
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