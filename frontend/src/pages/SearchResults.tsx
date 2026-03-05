import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

interface Lead {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: string;
  notes: string | null;
  created_at: string;
}

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<Lead[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [displayQuery, setDisplayQuery] = useState('');

  useEffect(() => {
    if (!query) {
      setLoading(false);
      return;
    }

    setDisplayQuery(window.location.search.split('q=')[1]?.split('&')[0] || query);

    setLoading(true);
    fetch(`/api/leads/search?q=${encodeURIComponent(query)}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
        } else {
          setResults(data.results);
        }
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [query]);

  const getStatusColor = (status: string): string => {
    const colors = {
      new: 'bg-neon-green/20 text-neon-green border-neon-green/50',
      contacted: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50',
      qualified: 'bg-neon-purple/20 text-neon-purple border-neon-purple/50',
      lost: 'bg-neon-pink/20 text-neon-pink border-neon-pink/50',
    };
    return colors[status] || colors.new;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/" className="text-neon-cyan hover:text-neon-pink transition-colors mb-6 inline-block">
        ← Back to Home
      </Link>

      <h1 className="text-3xl font-bold text-neon-cyan glow-cyan mb-2">
        Search Results
      </h1>
      <p className="text-white/60 mb-8">
        Searching for: <span className="text-neon-pink" dangerouslySetInnerHTML={{ __html: decodeURIComponent(displayQuery) }} />
      </p>

      {error && (
        <div className="bg-neon-pink/20 border border-neon-pink/50 rounded-lg p-4 mb-8">
          <p className="text-neon-pink">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="text-center text-neon-purple">Searching...</div>
      ) : results.length === 0 ? (
        <div className="text-center text-white/60">
          No results found.
        </div>
      ) : (
        <div className="grid gap-4">
          {results.map((lead) => (
            <div
              key={lead.id}
              className="bg-dark-surface border border-neon-purple/30 rounded-lg p-4 card-glow hover:border-neon-cyan/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{lead.name}</h3>
                  <p className="text-white/60 text-sm">{lead.company}</p>
                  <p className="text-white/40 text-xs">{lead.email}</p>
                  <p className="text-white/40 text-xs">{lead.phone}</p>
                  {lead.notes && <p className="text-white/40 text-xs mt-1">{lead.notes}</p>}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;
