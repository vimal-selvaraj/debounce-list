import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [list, setList] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearchValue, setDebouncedSearchValue] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await axios.get(
        'https://jsonplaceholder.typicode.com/posts/'
      );
      setList(response.data);
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    let timer;
    timer = setTimeout(() => {
      setDebouncedSearchValue(searchValue);
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, [searchValue]);

  const filter = list.filter((i) =>
    i?.title?.toLowerCase().includes(debouncedSearchValue.toLowerCase())
  );
  return (
    <>
      <h1>Debounce search</h1>

      <input
        placeholder="enter value"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>sl.no</th>
            <th>name</th>
          </tr>
        </thead>
        <tbody>
          {filter.map((item) => {
            return (
              <tr key={item.id}>
                <td>{item?.userId}</td>
                <td>{item?.title}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default App;
