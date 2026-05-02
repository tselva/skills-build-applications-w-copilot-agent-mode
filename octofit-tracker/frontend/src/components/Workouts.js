import React, { useEffect, useState } from 'react';

function Workouts() {
  const [items, setItems] = useState([]);
  const endpoint = process.env.REACT_APP_CODESPACE_NAME
    ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
    : 'http://localhost:8000/api/workouts/';

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Workouts endpoint:', endpoint);
        const response = await fetch(endpoint);
        const data = await response.json();
        console.log('Workouts fetched data:', data);
        const normalized = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
        setItems(normalized);
      } catch (error) {
        console.error('Workouts fetch error:', error);
      }
    };

    fetchData();
  }, [endpoint]);

  return (
    <section>
      <h2>Workouts</h2>
      <ul className="list-group">
        {items.map((item, index) => (
          <li key={item.id ?? item.name ?? index} className="list-group-item">
            <strong>{item.name ?? 'Workout'}</strong> - {item.description ?? 'No description'}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Workouts;
