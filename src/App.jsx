import { useState, useRef, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import placeholderImg from "./assets/book.jpg";
import "./App.css";

function App() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookDescription, setNewBookDescription] = useState("");
  const [newBookImage, setNewBookImage] = useState("");
  const [sortBy, setSortBy] = useState("none");

  const inputRef = useRef(null); //ссылка на поле ввода

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (event) => {
    event.preventDefault();

    if (newBookTitle.trim()) {
      const newBook = {
        id: Date.now(),
        title: newBookTitle.trim(),
        description: newBookDescription.trim(),
        imageUrl: newBookImage.trim(),
        dateAdded: new Date().toLocaleDateString(),
      };

      setBooks([...books, newBook]);
      setNewBookTitle("");
      setNewBookDescription("");
      setNewBookImage("");

      inputRef.current.focus();
    }
  };

  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const getSortedBooks = () => {
    const booksCopy = [...books];

    if (sortBy === "title") {
      return booksCopy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "date") {
      return booksCopy.sort((a, b) => b.id - a.id);
    } else {
      return booksCopy;
    }
  };

  const sortedBooks = getSortedBooks();

  const handleImageError = (e) => {
    e.target.src = placeholderImg;
    e.target.onerror = null;
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">
        Моя коллекция книг
      </h1>

      <form
        onSubmit={addBook}
        className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Название</label>
          <input
            ref={inputRef}
            type="text"
            value={newBookTitle}
            onChange={(e) => setNewBookTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Введите название"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">URL для фото</label>
          <input
            type="text"
            onChange={(e) => setNewBookImage(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            value={newBookImage}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium mb-1">Описание</label>
          <textarea
            value={newBookDescription}
            onChange={(e) => setNewBookDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Краткое описание книги"
            rows="2"
          ></textarea>
        </div>

        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md"
        >
          Добавить книгу
        </button>
      </form>

      {books.length > 0 && (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Всего книг: {books.length}
            </h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="none">Без сортировки</option>
              <option value="title">По названию</option>
              <option value="date">По дате</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <img
                  src={book.imageUrl || placeholderImg}
                  alt={book.title}
                  className="w-full h-48 object-cover"
                  onError={handleImageError}
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2">{book.title}</h3>
                  {book.description && (
                    <p className="text-gray-600 text-sm mb-3">
                      {book.description}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mb-3">
                    Добавлено: {book.dateAdded}
                  </p>
                  <button
                    onClick={() => removeBook(book.id)}
                    className="w-full bg-red-500 text-white py-1 px-3 rounded-md"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {books.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">
            Книг пока нет. Добавьте первую!
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
