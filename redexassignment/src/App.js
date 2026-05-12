import { useDispatch, useSelector } from "react-redux";
import {addMovie,removeMovie,bookMovie,cancelMovie} from "./MovieSlice";
import { addBook,removebook, buybook,returnbook,} from "./BookSlice";

import { useState } from "react";

const App = () => {

  
  const movies = useSelector((state) => state.movies);
  
  const books = useSelector((state) => state.books);
  
  const dispatch = useDispatch();

  const [movieName, setMovieName] = useState("");
  const [tickets, setTickets] = useState("");
  
  const [bookName, setBookName] = useState("");
  const [quantity, setQuantity] = useState("");

  return (
    <>
      <h1>Movie & Book Management System</h1>

      <h2>Movie Module</h2>

      <h3>Admin Features</h3>

      <input type="text" placeholder="Enter Movie Name"onChange={(e) => setMovieName(e.target.value)}/>
      <input type="number" placeholder="Enter Tickets" onChange={(e) => setTickets(e.target.value)}/>

      <button onClick={() => dispatch(addMovie({
              name: movieName,
              tickets: Number(tickets),
            })
          )} >
        Add Movie
      </button>

      <h3>Movies List</h3>

      {Object.entries(movies).map(([name, count]) => (
        <div key={name}>
          <h4>
            Movie : {name} | Tickets : {count}
          </h4>

          <button onClick={() => dispatch(bookMovie(name))}> Book Ticket</button>
          <button onClick={() => dispatch(cancelMovie(name))}>Cancel Ticket </button>
          <button onClick={() => dispatch(removeMovie(name))}> Remove Movie </button>
        </div>
      ))}

      
      <h2>Book Module</h2>

      <h3>Admin Features</h3>

      <input type="text"  placeholder="Enter Book Name" onChange={(e) => setBookName(e.target.value)}  />
      <input  type="number"  placeholder="Enter Quantity"  onChange={(e) => setQuantity(e.target.value)}  />

      <button
        onClick={() =>
          dispatch(
            addBook({
              name: bookName,
              quantity: Number(quantity),
            })
          )
        }
      >
        Add Book
      </button>

      <h3>Books List</h3>

      {Object.entries(books).map(([name, count]) => (
        <div key={name}>
          <h4>
            Book : {name} | Quantity : {count}
          </h4>

          <button onClick={() => dispatch(buybook(name))}>Buy Book</button>
          <button onClick={() => dispatch(returnbook(name))}>Return Book</button>
          <button onClick={() => dispatch(removebook(name))}>Remove Book</button>
        
        </div>
      ))}
    </>
  );
};

export default App;