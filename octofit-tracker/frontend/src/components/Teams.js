import React, { useEffect, useState } from 'react';

function Teams() {
  const [items, setItems] = useState([]);
  const endpoint = process.env.REACT_APP_CODESPACE_NAME
    ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
    : 'http://localhost:8000/api/teams/';

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Teams endpoint:', endpoint);
        const response = await fetch(endpoint);
        const data = await response.json();
        console.log('Teams fetched data:', data);
        const normalized = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
        setItems(normalized);
      } catch (error) {
        console.error('Teams fetch error:', error);
      }
    };

    fetchData();
  }, [endpoint]);

  return (
    <section>
      <h2>Teams</h2>
      <ul className="list-group">
        {items.map((item, index) => (
          <li key={item.id ?? item.name ?? index} className="list-group-item">
            {item.name ?? 'Unnamed team'}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Teams;
