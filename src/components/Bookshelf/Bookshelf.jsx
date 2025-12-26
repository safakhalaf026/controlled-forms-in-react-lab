import { useState } from "react";

const Bookshelf = () => {
    const [books, setBooks] = useState([])
    const [newBook, setNewBook] = useState({
        title:'',
        author:''
    })
    
    const handleInputChange = (event) =>{ 
        newBook[event.target.name]
        setNewBook({...newBook, [event.target.name]: event.target.value})
    }

    const handleSubmit = (event) =>{
        event.preventDefault()
        setBooks(books=>[...books,newBook])
        setNewBook({
            title:'',
            author:''
        })
        console.log(books)
    }


    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">Title</label>
                    <input onChange={handleInputChange} name="title" id="title" value={newBook.title} type="text" />

                    <label htmlFor="author">Author</label>
                    <input onChange={handleInputChange}  name="author" id="author" value={newBook.author} type="text" />

                    <button>Add book</button>
                </form>
            </div>
            <div className="bookCardsDiv">
                {books.map((eachBook) =>
                    <div className="eachBookDiv" key={eachBook.title}><h2>{eachBook.title}</h2> <p>By {eachBook.author}</p></div>
                )}</div>
        </div>

    )
}

export default Bookshelf