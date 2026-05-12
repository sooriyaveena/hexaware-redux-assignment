import { useState } from "react";
import MyContext from "./MyContext";
import { Show } from "./Show";

export default function App() {

  const [age, setAge] = useState(21);
  const [name, setName] = useState("Jane");

  return (
    <MyContext.Provider value={{ age, name }}>
      <Show />
    </MyContext.Provider>
  );
}