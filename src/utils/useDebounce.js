import { useEffect, useState } from "react";

export default function useDebounce(value, delay){
  const [deboundValue, setDeboundValue] = useState(value); 
  useEffect(() => {

    const timeID = setTimeout(() => {
      setDeboundValue(value);
    }, delay)

    return () => {
      clearTimeout(timeID);
    }
  },[value, delay]);

  return deboundValue;
}