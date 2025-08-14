import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);


  const fetchItems = useCallback(async ({limit = 2, offset = 0, q = '', signal}={}) => {
    const params = new URLSearchParams({ limit, offset});
    if (q) params.append('q', q);
    
    const url = `http://localhost:4001/api/items?${params.toString()}`;
    const res = await fetch(url, { signal });
    const json = await res.json();

    console.log('Fetched items:', json);
    console.log("appending items:", json.items, "to", items);

    if(!offset) {
      setItems(json.items);
    }else {
      setItems(prevItems => [...prevItems, ...json.items]);
    }
    setTotal(json.total);


    return json.items;
  }, []);

  return (
    <DataContext.Provider value={{ items, total, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);