const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((d) => d.id === id);
}

const book = getBooks(3);

// // const titles = books.map((book) => book.title); //gets all elements of array and uses a function to do something to the array

// // const esstialData = books.map((book) => ({
// //   title: book.title,
// //   book: book.author,
// // })); //use () instead of return for less code
// // console.log(esstialData);

// // const longBooks = books
// //   .filter((book) => book.pages > 500)
// //   .filter((book) => book.hasMovieAdaptation);
// // //Same as .map but uses a condition not function (if true goes into array, if not it doesn't get into new aaray)
// // longBooks;

// // const adventureBooks = books
// //   .filter((books) => books.genres.includes("adventure")) //includes checks if that keyword/attriubte is in the array/object
// //   .map((book) => book.title);
// // adventureBooks;

// // .reduce's inner function always needs two parameters

// // const totalPages = books.reduce((acc, book) => acc + book.pages, 0); //Goal is to reudce whole array into one value. Has two values first one is the function and the second one is hte starter value
// // // console.log(totalPages); //the acc is used to show the second value (first its acc = 0 then 0 + 1216, then at the next run its acc = 1216 then 1216 + 295 and so on)

// // const x = [3, 7, 1, 9, 11];
// // const sortedUp = x.slice().sort((a, b) => a - b); //this is ascending, a is current value b is next value (we use slice to make a copy and noy mutate array cuz react dont like mutated arraies)
// // const sortedDown = x.slice().sort((a, b) => b - a); //this is descending, a is current value b is next value
// // sortedDown;

// // const sortedPages = books.slice().sort((a, b) => b.pages - a.pages); //the.pages helps move objects
// // sortedPages;

// // 1) Add book object to array

// // const newBook = {
// //   id: 6,
// //   title: "Harry Potter and the Chamber",
// //   author: "J.K. Rowling",
// // };

// // const booksAfterAdd = [...books, newBook];
// // booksAfterAdd;

// // // 2) Delete book object from array
// // const booksAfterDelete = booksAfterAdd.filter((book) => book.id !== 3); //deletes book 3 becuase !== is only true if id isn't 3
// // booksAfterDelete;

// // // 3) Update book object in the array
// // const booksAfterUpdate = booksAfterDelete.map(
// //   (book) => (book.id === 1 ? { ...book, pages: 1 } : book) // inside the {} the book object for the first book is spread and the pages is overide becuase its the second parameter in the function
// // );
// // booksAfterUpdate;

// // Destructuring;

// // const book = getBook(3);

// // const {
// //   title,
// //   author,
// //   pages,
// //   publicationDate,
// //   genres,
// //   hasMovieAdaptation,
// // } = // {} used to make multiple varbiles from one object (ex. book)
// //   book;

// // const [primaryGenre, secGengre, ...otherGenres] = genres; //...list all other elements and [] used to make multiple varbiles from one array (ex. genre)

// // const newGenres = [...genres, "epic fantasy"]; //...spreads the values in the array to make it possible to add new value into one array
// // newGenres;

// // const updatedBook = { ...book, moviePub: "2001", pages: 1210 }; //...spreads the values in the object to make it possible to add new value into one object, you could also change values if you put the ... first and remake a property
// // updatedBook;

// // const summary = `The book: ${title.split("")}`; // `` always the use of variables
// // summary;

// const pagesRange =
//   pages > 1000 //this is an condition
//     ? "over a thousand" //if true
//     : "less than 1000"; //if false

// pagesRange;

// const getYear = (str) => str.split("-")[0];
// console.log(getYear);

// console.log(true && "Some string"); //when it finds the first false value it stops
// console.log(false && "Some string");
// console.log(hasMovieAdaptation && "This book has a movie");

// // falsy: 0, '', null, undefined, and false
// console.log("jonas" && "Some string");
// console.log(0 && "Some string");

// console.log(true || "Some string"); //when it finds the first true value it stops
// console.log(false || "Some string");
// console.log(book.translations.spanish || "This book has a movie");
// const spanishTrans = book.translations.spanish || ["Not Translate"];
// spanishTrans;

// console.log(book.reviews.librarything.reviewsCount);
// const countWrong = book.reviews.librarything.reviewsCount || "no data";
// countWrong;

// const count = book.reviews.librarything.reviewsCount ?? "no data"; //only returns the second value when the first value is null or undefined, not when its 0 or empty string
// count;

// function getTotalReviewCount(book) {
//   const goodreads = book.reviews?.goodreads?.reviewsCount;
//   const librarything = book.reviews?.librarything?.reviewsCount ?? 0; // ?. is optional changing which stops reads if its undefined
//   return goodreads + librarything;
// }

// console.log(getTotalReviewCount(book));

// fetch("https://jsonplaceholder.typicode.com/todos")
//   .then((res) => res.json()) //the .then wait for the previous promise/code to be forfilled before starting its task and .json make data into string/JS
//   .then((data) => console.log(data));

// console.log("hi");

// async function waitForData() {
//   //always returns a promise, so much sure code is finished inside of async function
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos");
//   const data = await res.json();
//   console.log(data);
// }
// waitForData();
// console.log("hi");
