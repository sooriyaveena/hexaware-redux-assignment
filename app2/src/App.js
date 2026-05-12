import { useDispatch, useSelector } from "react-redux"
import { addjava, salejava,addNjava,adddsa,saledsa,addReact,subReact ,subNJava,addNReact,subNReact,addNDsa,subNDsa} from "./bookSlice"
import { useState } from "react"
 
const App=()=>
{
 
const book=useSelector((state)=>state.books)
   
let [nbk,setnbk]=useState(0);
 
   let dispatch=useDispatch()
 
  console.log(book)
  const handlebk=(e)=>
  {
setnbk(e.target.value)
  }
    return(<>
     
      <h1> ADMIN </h1>
      <h2> JAVA {book.java}  DSA {book.dsa}   React {book.react}</h2>
 
 
   <input type="number" placeholder="enter no of books" onChange={handlebk}/>

       <button onClick={()=> dispatch(addjava())} > ADD Java </button>
        <button onClick={()=>dispatch(salejava())}> remove Java </button>
        <button onClick={()=>dispatch(adddsa())}> ADD dsa </button>
        <button onClick={()=>dispatch(saledsa())}> remove dsa </button> 
        <button onClick={()=>dispatch(addReact())}> ADD React </button>
        <button onClick={()=>dispatch(subReact())}> remove react </button> 
        <button onClick={()=>dispatch(addNjava(nbk))}> add n java books </button>
        <button onClick={()=>dispatch(subNJava(nbk))}> sub n java books </button>
        <button onClick={()=>dispatch(addNDsa(nbk))}> add n dsa books </button>
        <button onClick={()=>dispatch(subNDsa(nbk))}> sub n dsa books </button>
        <button onClick={()=>dispatch(addNReact(nbk))}> add n react books </button>
        <button onClick={()=>dispatch(subNReact(nbk))}> sub n react books </button>
   
    </>)
}
export default App