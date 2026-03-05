import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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

function Home() {
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leads/recent")
      .then((res) => res.json())
      .then((data) => {
        setRecentLeads(data.results);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status: string): string => {
    const colors = {
      new: "bg-neon-green/20 text-neon-green border-neon-green/50",
      contacted: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50",
      qualified: "bg-neon-purple/20 text-neon-purple border-neon-purple/50",
      lost: "bg-neon-pink/20 text-neon-pink border-neon-pink/50",
    };
    return colors[status] || colors.new;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-neon-cyan glow-cyan mb-4">
          CRM4YEW
        </h1>
        <p className="text-xl text-neon-purple glow-purple mb-8">
          Retrowave Industries PoC
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-neon-pink glow-pink mb-6">
          Recent Leads
        </h2>

        {loading ? (
          <div className="text-center text-neon-purple">Loading...</div>
        ) : (
          <div className="grid gap-4">
            {recentLeads.map((lead) => (
              <div
                key={lead.id}
                className="bg-dark-surface border border-neon-purple/30 rounded-lg p-4 card-glow hover:border-neon-cyan/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {lead.name}
                    </h3>
                    <p className="text-white/60 text-sm">{lead.company}</p>
                    <p className="text-white/40 text-xs">{lead.email}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(lead.status)}`}
                  >
                    {lead.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
