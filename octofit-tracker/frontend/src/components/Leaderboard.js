import React, { useEffect, useState } from 'react';

function Leaderboard() {
  const [items, setItems] = useState([]);
  const endpoint = process.env.REACT_APP_CODESPACE_NAME
    ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
    : 'http://localhost:8000/api/leaderboard/';

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Leaderboard endpoint:', endpoint);
        const response = await fetch(endpoint);
        const data = await response.json();
        console.log('Leaderboard fetched data:', data);
        const normalized = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
        setItems(normalized);
      } catch (error) {
        console.error('Leaderboard fetch error:', error);
      }
    };

    fetchData();
  }, [endpoint]);

  return (
    <section>
      <h2>Leaderboard</h2>
      <ul className="list-group">
        {items.map((item, index) => (
          <li key={item.id ?? index} className="list-group-item">
            User: {item.user ?? 'unknown'} - Score: {item.score ?? 'n/a'}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Leaderboard;
