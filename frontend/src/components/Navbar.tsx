import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search)}`);
    }
  };

  return (
    <nav className="bg-dark-surface/80 backdrop-blur-sm border-b border-grid-line px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-3xl font-bold text-neon-pink glow-pink tracking-wider">
          CRM4YEW
        </Link>
        
        <form onSubmit={handleSearch} className="flex-1 max-w-md mx-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads..."
            className="w-full px-4 py-2 bg-dark-bg border border-neon-purple/50 rounded-lg text-white placeholder-neon-purple/50 focus:outline-none focus:border-neon-cyan input-glow transition-all"
          />
        </form>
      </div>
    </nav>
  );
}

export default Navbar;
