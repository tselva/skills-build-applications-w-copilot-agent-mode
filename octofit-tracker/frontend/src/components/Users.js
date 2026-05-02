import React, { useEffect, useState } from 'react';

function Users() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const endpoint = process.env.REACT_APP_CODESPACE_NAME
    ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/users/`
    : 'http://localhost:8000/api/users/';

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Users endpoint:', endpoint);
        const response = await fetch(endpoint);
        const data = await response.json();
        console.log('Users fetched data:', data);
        const normalized = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
        setItems(normalized);
      } catch (error) {
        console.error('Users fetch error:', error);
      }
    };

    fetchData();
  }, [endpoint]);

  const filteredItems = items.filter((item) => {
    const value = `${item.name ?? ''} ${item.email ?? ''}`.toLowerCase();
    return value.includes(query.toLowerCase());
  });

  return (
    <section className="card data-card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <h2 className="h3 mb-0">Users</h2>
          <a className="link-primary" href={endpoint} target="_blank" rel="noreferrer">Open API Endpoint</a>
        </div>

        <form className="row g-2 mb-3" onSubmit={(e) => e.preventDefault()}>
          <div className="col-sm-8">
            <input
              type="text"
              className="form-control"
              placeholder="Filter by name or email"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="col-sm-4 d-flex gap-2">
            <button type="button" className="btn btn-primary" onClick={() => setQuery('')}>Clear</button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(true)}>API Info</button>
          </div>
        </form>

        <div className="table-responsive">
          <table className="table table-striped table-hover data-table align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Team</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item, index) => (
                <tr key={item.id ?? item.email ?? index}>
                  <td>{item.name ?? 'Unknown'}</td>
                  <td>{item.email ?? 'no-email'}</td>
                  <td>{item.team ?? 'n/a'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <>
          <div className="modal d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Users API</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
                </div>
                <div className="modal-body">
                  <p className="mb-0">{endpoint}</p>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show" />
        </>
      )}
    </section>
  );
}

export default Users;
