import React, { useEffect, useState } from 'react';
import { api, API_BASE } from '../api';

function Dashboard() {
  const [items, setItems] = useState([]);

  const [form, setForm] = useState({ id: null, imageUrl: '', title: '', description: '', link: '' });
  const [file, setFile] = useState(null);

  function resetForm() {
    setForm({ id: null, imageUrl: '', title: '', description: '', link: '' });
  }

  useEffect(() => {
    api.getCards().then(setItems).catch(() => setItems([]));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    let payload = { ...form };
    if (file) {
      const data = await api.upload(file);
      payload.imageUrl = data.url.startsWith('http') ? data.url : `${API_BASE}${data.url}`;
    }
    if (form.id == null) {
      api.createCard(payload).then((saved) => setItems((prev) => [...prev, saved]));
    } else {
      api.updateCard(form.id, payload).then((saved) => setItems((prev) => prev.map((it) => (it.id === saved.id ? saved : it))));
    }
    resetForm();
  }

  function handleEdit(item) {
    setForm(item);
  }

  function handleDelete(id) {
    api.deleteCard(id).then(() => setItems((prev) => prev.filter((it) => it.id !== id)));
    if (form.id === id) resetForm();
  }

  return (
    <div className="page page-dashboard">
      <div className="dashboard-layout">
        <form className="card form" onSubmit={handleSubmit}>
          <h3 className="form-title">{form.id == null ? 'Add card' : 'Update card'}</h3>
          <label className="form-label">
            <span>Image</span>
            <input className="input" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} />
          </label>
          <label className="form-label">
            <span>Title</span>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" required />

          </label>
          <label className="form-label">
            <span>Description</span>
            <textarea className="input" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" required />
          </label>
          <label className="form-label">
            <span>Read more link</span>
            <input className="input" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://..." required />
          </label>
          <div className="form-actions">
            <button className="btn" type="submit">{form.id == null ? 'Add' : 'Update'}</button>
            {form.id != null && (
              <button className="btn btn-secondary" type="button" onClick={resetForm}>Cancel</button>
            )}
          </div>
        </form>

        <div className="cards-grid">
          {items.map((it) => (
            <div className="card" key={it.id}>
              <div className="card-media">
                <img src={it.imageUrl} alt={it.title} />
                <div className="card-overlay">
                  <h3 className="card-title">{it.title}</h3>
                  <p className="card-text">{it.description}</p>
                  <div className="card-actions">
                    <a className="btn btn-link" href={it.link} target="_blank" rel="noreferrer">Read more</a>
                  </div>
                </div>
              </div>
              <div className="row actions-row">
                <button className="btn btn-secondary" onClick={() => handleEdit(it)}>Edit</button>
                <button className="btn btn-danger" onClick={() => handleDelete(it.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;



