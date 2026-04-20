import React, { useCallback, useMemo, useState } from "react";
import "./App.css";
import Item from "./components/Item";

function App() {
  const [items, setItems] = useState<string[]>([]);
  const [textInput, setTextInput] = useState<string>("");
  function addItemToList() {
    setItems([...items, `Item ${items.length}`]);
  }

  const testFunction = useCallback(() => {
    console.log("test");
  }, []);

  const countItemsWithOne = useMemo(() => {
    return items.filter((item) => item.includes("1")).length;
  }, [items]);

  return (
    <div className="App">
      <input
        type="text"
        value={textInput}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTextInput(e.target.value)
        }
      />
      <button onClick={addItemToList}>Add Item</button>
      <ul>
        {items.map((item) => (
          <Item key={item} name={item} testFunction={testFunction} />
        ))}
      </ul>
      <div>Count: {countItemsWithOne}</div>
    </div>
  );
}

export default App;
