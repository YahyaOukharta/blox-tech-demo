import { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import {VariableSizeList as List} from 'react-window';

function Items() {
  const { items, total, fetchItems } = useData();
  const [query, setQuery] = useState('');
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  
  const limit = 20;
   
  useEffect(() => {
    if (!isInitialLoad) return;

    const controller = new AbortController();
    setLoading(true);

    fetchItems({
      limit,
      offset: 0,
      q: query,
      signal: controller.signal
    }).then(() => {
      setLoading(false);
      setIsInitialLoad(false);
      setOffset(limit);
    })
    .catch(err => {
      setLoading(false);
    });

    return () => controller.abort();
  }, [query, fetchItems, isInitialLoad]);

  const handleSearch = (newQuery) => {
    setQuery(newQuery);
    setOffset(0);
    setIsInitialLoad(true);
  };

  const loadMore = () => {
    if (offset >= total) return;
    
    setLoading(true);
    fetchItems({
      limit,
      offset,
      q: query,
    }).then(() => {
      setOffset(prev => prev + limit);
      setLoading(false);
    });
  };

  if (loading && !items.length) return <p>Loading...</p>;

 const Row = ({ index, style }) => (
    <div style={style}>
      <Link to={'/items/' + items[index].id}>
        {items[index].name}
      </Link>
    </div>
  );

  return (
    <div>
      <h2>Items ({total})</h2>
     <input
        type='text' 
        value={query}
        placeholder='Search in names and categories'
        onChange={e => handleSearch(e.target.value)}
      />

      <List
        style={{ margin: '20px 0', border: '1px solid #ccc' }}
        height={350}
        itemCount={items.length}
        itemSize={() => 35}
        width="20%"
      >
        {Row}
      </List>
      {total > items.length && (
        <button
          onClick={loadMore}
          disabled={loading}
        >
          Load more
        </button>
      )}
    </div>
  );
}

export default Items;