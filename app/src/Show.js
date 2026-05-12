import { useContext } from "react";
import MyContext from "./MyContext";

export const Show = () => {

  const { age, name } = useContext(MyContext);

  return (
    <>
      <h1>AGE {age}</h1>
      <h1>NAME {name}</h1>
    </>
  );
};