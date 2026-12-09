const apiUrl = " https://matthew-dean-brown.github.io/lifechoices_api/"; 

// TODO: Fetch all books and use filter() to keep only the Fantasy books
async function manipulateLibraryData() {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    const books = data.books;
    const authors = data.authors;
    const loans = data.loans;

    const fantasyBooks = books.filter(
      (book) => book.genre.toLowerCase() === "fantasy"
    );
    console.log("Fantasy Books:", fantasyBooks);

    // TODO: Use sort() to order the books by rating, highest first
    const sortedByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("Books Sorted by Rating (Highest First):", sortedByRating);

    // TODO: Use find() to get the first book published before 1950
    // Updated to use `book.year` to match your JSON
    const pre1950Book = books.find((book) => book.year < 1950);
    console.log("First Book Published Before 1950:", pre1950Book);

    // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = Number((totalPages / books.length).toFixed(1));
    console.log("Average Number of Pages:", averagePages);

    // TODO: Fetch the authors and add an authorName property to each book using its authorId
    const booksWithAuthorNames = books.map((book) => {
      const author = authors.find((a) => a.id === book.authorId);
      return {
        ...book,
        authorName: author ? author.name : "Unknown Author",
      };
    });
    console.log("Books with Author Names:", booksWithAuthorNames);

    // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const author6 = authors.find((a) => a.id === 6);
    const author6Titles = books
      .filter((book) => book.authorId === author6.id)
      .map((book) => book.title);
    console.log(`Titles written by ${author6.name}:`, author6Titles);

    // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
    const member1Loans = loans.filter((loan) => loan.memberId === 1);
    console.log(`Books borrowed by Member 1: ${member1Loans.length}`);

  } catch (error) {
    console.error("Error fetching or manipulating data:", error);
  }
}

manipulateLibraryData();