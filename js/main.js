const STORAGE_KEY = 'BOOKSHELF_APP';
const books = [];

document.addEventListener('DOMContentLoaded', function () {
  document.querySelector('#incompleteBookList').innerHTML = '';
  document.querySelector('#completeBookList').innerHTML = '';
  
  const bookSubmit = document.getElementById('bookFormSubmit');
  bookSubmit.addEventListener('click', function (e) {
    e.preventDefault();
    addBook();
  });
  
  const searchSubmit = document.getElementById('searchSubmit');
  searchSubmit.addEventListener('click', function (e) {
    e.preventDefault();
    searchBook();
    document.getElementById('searchBookTitle').value = '';
  });
  loadDataFromStorage();
  renderBooks();
});

function addBook() {
  const titleBook = document.getElementById('bookFormTitle').value;
  const authorBook = document.getElementById('bookFormAuthor').value;
  const yearBook = document.getElementById('bookFormYear').value;
  const isCompleted = document.getElementById('bookFormIsComplete').checked;
  const generateIdBook = +new Date();

  const bookObject = {
    id: generateIdBook,
    title: titleBook,
    author: authorBook,
    year: yearBook,
    isComplete: Boolean(isCompleted),
  };
  
  const title = document.getElementById('bookFormTitle')
  const author = document.getElementById('bookFormAuthor')
  const year = document.getElementById('bookFormYear')

  if(document.getElementById('bookFormTitle').value == ''){
    title.style.border = '3px solid var(--secondary-color)';

  }else if(document.getElementById('bookFormAuthor').value == ''){
    title.style.border = '2px solid var(--background-color)';
    author.style.border = '3px solid var(--secondary-color)';

  }else if(document.getElementById('bookFormYear').value == ''){
    author.style.border = '2px solid var(--background-color)';
    year.style.border = '3px solid var(--secondary-color)';

  }else{
    title.style.border = '2px solid var(--background-color)';
    author.style.border = '2px solid var(--background-color)';
    year.style.border = '2px solid var(--background-color)';

    books.push(bookObject);
    renderBooks();
    saveDataBook();

    title.value = '';
    author.value = '';
    year.value = '';
    document.getElementById('bookFormIsComplete').checked = false;
  }

}

function createBookElement(bookObject) {
  const bookItem = document.createElement('div');
  bookItem.setAttribute('data-bookid', bookObject.id);
  bookItem.setAttribute('data-testid', 'bookItem');

  bookItem.innerHTML = `
  <h3 data-testid="bookItemTitle">${bookObject.title}</h3>
  <p data-testid="bookItemAuthor">Penulis: ${bookObject.author}</p>
  <p data-testid="bookItemYear">Tahun: ${bookObject.year}</p>
  <div>
  <button data-testid="bookItemIsCompleteButton">${bookObject.isComplete ? 'Belum Selesai' : 'Selesaikan Buku'}</button>
  <button data-testid="bookItemDeleteButton">Hapus Buku</button>
  <button data-testid="bookItemEditButton">Edit Buku</button>
  </div>
  `;

  bookItem.querySelector('[data-testid="bookItemIsCompleteButton"]').addEventListener('click', function () {
    switchBook(bookObject.id);
  });
  bookItem.querySelector('[data-testid="bookItemDeleteButton"]').addEventListener('dblclick', function () {
    removeBook(bookObject.id);
  });
  bookItem.querySelector('[data-testid="bookItemEditButton"]').addEventListener('click', function () {
    editBook(bookObject.id);
  });

  return bookItem;
}

function renderBooks() {
  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');
  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  books.forEach((book) => {
    const bookElement = createBookElement(book);

    if (book.isComplete) {
      completeBookList.append(bookElement);
    } else {
      incompleteBookList.append(bookElement);
    }
  });
}
function saveDataBook() {
  const dataBooks = JSON.stringify(books);
  localStorage.setItem(STORAGE_KEY, dataBooks);
}

function loadDataFromStorage() {
  const allDataBooks = localStorage.getItem(STORAGE_KEY);
  let data = JSON.parse(allDataBooks);

  if (data !== null) {
    for (const book of data) {
      books.push(book);
    }
  }
}

function findBookIndex(bookId) {
  if (!Array.isArray(books)) return null;
  for (const index in books) {
    if (books[index].id == bookId) {
      return index;
    }
  }
  return -1;
}
function switchBook(bookId) {
  const bookTarget = findBookIndex(bookId);
  if (bookTarget !== -1) {
    books[bookTarget].isComplete = !books[bookTarget].isComplete;
    console.log('status isComplete: ' + books[bookTarget].isComplete);
  } else {
    console.log('buku tidak ada');
  }
  console.log('berhasil mengubah status buku');
  renderBooks();
  saveDataBook();
}
function removeBook(bookId) {
  const bookTarget = findBookIndex(bookId);
  if (bookTarget !== -1) {
    books.splice(bookTarget, 1);
    saveDataBook();
    renderBooks();
    console.log('berhasil menghapus buku');
  }
}
function editBook(bookId) {
  const bookIndex = findBookIndex(bookId);
  if (bookIndex === -1) {
    alert('Buku tidak ditemukan!');
    return;
  }

  const book = books[bookIndex];

  const formEditBook = document.getElementById('EditBook');
  formEditBook.innerHTML = `
  <h2>Edit Buku</h2>
  <form id="bookForm" data-testid="bookForm">
  <div>
  <label for="bookFormTitle">Judul</label>
  <input id="bookFormTitle" type="text" required data-testid="bookFormTitleInput" value="${book.title}" />
  </div>
  <div>
  <label for="bookFormAuthor">Penulis</label>
  <input id="bookFormAuthor" type="text" required data-testid="bookFormAuthorInput" value="${book.author}"/>
  </div>
  <div>
  <label for="bookFormYear">Tahun</label>
  <input id="bookFormYear" type="number" required data-testid="bookFormYearInput" max="2025" min="1" value="${book.year}"/>
  </div>
  <div class="checkbox">
  <label for="bookFormIsComplete">Selesai dibaca</label>
  <input
  id="bookFormIsComplete"
  type="checkbox"
  data-testid="bookFormIsCompleteCheckbox"
  value="${book.isComplete}"
  />
  </div>
  <button id="Edit" type="submit" data-testid="bookFormSubmitButton">
  Simpan Perubahan
  </button>
  <button id="cancelEdit" type="submit" data-testid="bookFormSubmitButton">
  Batal Untuk Mengedit
  </button>
  </form>
  `;

  document.getElementById('Edit').addEventListener('click', function (event) {
    event.preventDefault();
    books[bookIndex].title = document.getElementById('bookFormTitle').value;
    books[bookIndex].author = document.getElementById('bookFormAuthor').value;
    books[bookIndex].year = document.getElementById('bookFormYear').value;
    console.log('Berhasil Mengedit Buku');
    saveDataBook();
    window.location.reload();
  });
  document.getElementById('cancelEdit').addEventListener('click', function () {});
  renderBooks();
  saveDataBook();
}

function searchBook() {
  const search = document.getElementById('searchBookTitle').value.toLowerCase();

  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  books.forEach((book) => {
    if (book.title.toLowerCase().includes(search)) {
      const bookElement = createBookElement(book);
      if (book.isComplete) {
        completeBookList.appendChild(bookElement);
      } else {
        incompleteBookList.appendChild(bookElement);
      }
    } else {
      console.log('Maaf, buku tidak ditemukan');
    }
  });
}

// const textTitle = document.getElementsByClassName('title')
// const textForDelete = document.createElement('h6');
// textForDelete.innerHTML = 'doble click for deleted'
// textTitle[0].appendChild(textForDelete)
