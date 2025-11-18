import React, { useState, useEffect } from 'react';
import BiasCard from '../components/BiasCard';
import { biasesAPI } from '../services/api';

export default function BiasLibrary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [biases, setBiases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = ['All', 'Memory', 'Decision-Making', 'Social'];

  useEffect(() => {
    loadBiases();
  }, []);

  async function loadBiases() {
    try {
      setLoading(true);
      const response = await biasesAPI.getAll();
      setBiases(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load biases. Is the backend running?');
      console.error('Error loading biases:', err);
    } finally {
      setLoading(false);
    }
  }

  const filtered = biases.filter(b => {
    const matchesQuery = query === '' || b.name.toLowerCase().includes(query.toLowerCase()) || b.description.toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === 'All' || b.category === category;
    return matchesQuery && matchesCat;
  });

  return (
    <section className="page container" style={{padding: '2rem'}}>
      <h2>Bias Library</h2>
      <p>Search and browse cognitive biases from the database.</p>

      {error && (
        <div style={{padding: '1rem', background: '#fee', border: '1px solid #fcc', borderRadius: 8, marginBottom: '1rem'}}>
          {error}
        </div>
      )}

      <div style={{display:'flex', gap: '1rem', margin: '1rem 0', alignItems: 'center'}}>
        <input aria-label="Search biases" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or keyword" style={{flex:1, padding: '.5rem 1rem'}} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{padding: '.5rem 1rem'}}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <div style={{textAlign: 'center', padding: '2rem'}}>Loading biases...</div>
      ) : (
        <div style={{display:'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1rem'}}>
          {filtered.length > 0 ? (
            filtered.map(b => <BiasCard key={b._id} bias={b} />)
          ) : (
            <p>No biases found. Try a different search or category.</p>
          )}
        </div>
      )}
    </section>
  );
}
