import React, { useEffect, useState } from 'react';

function Activities() {
  const [items, setItems] = useState([]);
  const endpoint = process.env.REACT_APP_CODESPACE_NAME
    ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
    : 'http://localhost:8000/api/activities/';

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Activities endpoint:', endpoint);
        const response = await fetch(endpoint);
        const data = await response.json();
        console.log('Activities fetched data:', data);
        const normalized = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
        setItems(normalized);
      } catch (error) {
        console.error('Activities fetch error:', error);
      }
    };

    fetchData();
  }, [endpoint]);

  return (
    <section>
      <h2>Activities</h2>
      <ul className="list-group">
        {items.map((item, index) => (
          <li key={item.id ?? index} className="list-group-item">
            {item.type ?? 'activity'} - {item.duration ?? 'n/a'} min
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Activities;
