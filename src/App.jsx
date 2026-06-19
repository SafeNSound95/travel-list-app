import { useState } from "react";
import Form from "./components/Form";
import Logo from "./components/Logo";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";

const App = () => {
  const [items, setItems] = useState([]);

  const handleAddItems = (item) => {
    setItems((items) => [...items, item]);
  };

  const handleDeleteItem = (itemToDelete) => {
    setItems((items) => items.filter((item) => item.id !== itemToDelete.id));
  };

  const handleUpdateItem = (itemToUpdate) => {
    setItems((items) =>
      items.map((item) => {
        return item.id !== itemToUpdate.id
          ? item
          : { ...item, packed: !item.packed };
      }),
    );
  };

  const reset = () => {
    if (confirm("Are you sure you want to delete all items?")) setItems([]);
  };

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onUpdateItem={handleUpdateItem}
        reset={reset}
      />
      <Stats items={items} />
    </div>
  );
};

export default App;
