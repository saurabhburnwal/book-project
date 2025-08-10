import { useState } from "react";
import BookList from "../../../final/BookList";
import BookCreate from "./BookCreate";

function App() {
    const [books, setBooks] = useState([])

    const editBookById = (id, newTitle) => {
        const updatedBooks = books.map((book) => {
            if (book.id === id) {
                return { ...book, title: newTitle}
            }
            return book
        })
        setBooks(updatedBooks)
    }

    const deleteBookById = (id) => {
        const updatedBooks = books.filter((book) => {
            return book.id !== id
        })
        setBooks(updatedBooks)
    }

    const bookCreate = (title) => {
        const updatedBooks = [...books, {id: Math.round(Math.random() * 9999), title: title}]
        setBooks(updatedBooks)
    }

    return (
        <>
        <BookList books={books} onDelete={deleteBookById} onEdit={editBookById} />
        <BookCreate onCreate={bookCreate} />
        </>
    )
}

export default App;
