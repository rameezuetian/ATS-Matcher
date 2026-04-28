import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await api.get("candidates/");
        // sort by highest AI score
        const sorted = res.data.sort((a, b) => b.ai_score - a.ai_score);
        setCandidates(sorted);
      } catch (err) {
        console.error("Failed to fetch candidates", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="glass-card px-8 py-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 bg-indigo-500 rounded-full mix-blend-multiply opacity-10 filter blur-2xl"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Recruiter<span className="text-gradient"> Dashboard</span></h3>
          <p className="mt-2 text-base text-slate-500 font-medium">Overview of recent applicants and their AI compatibility scores.</p>
        </div>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200/50">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Candidate</th>
                <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Applied Job ID</th>
                <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">AI Score</th>
                <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="4" className="px-8 py-10 text-center"><div className="w-8 h-8 mx-auto border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div></td></tr>
              ) : candidates.length === 0 ? (
                <tr><td colSpan="4" className="px-8 py-10 text-center text-slate-500 font-medium">No candidates found</td></tr>
              ) : (
                candidates.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-lg shadow-sm border border-indigo-200/50">
                          {candidate.name.charAt(0)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-bold text-slate-900">{candidate.name}</div>
                          <div className="text-xs font-medium text-slate-500">{candidate.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">Job Reference {candidate.job}</span>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center">
                          <span className={`text-sm font-extrabold ${candidate.ai_score > 75 ? 'text-green-600' : candidate.ai_score > 50 ? 'text-yellow-600' : 'text-red-500'}`}>
                            {candidate.ai_score ? `${candidate.ai_score.toFixed(1)}% Match` : 'Processing'}
                          </span>
                        </div>
                        {candidate.ai_score && (
                          <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1 overflow-hidden">
                            <div className={`h-1.5 rounded-full ${candidate.ai_score > 75 ? 'bg-green-500' : candidate.ai_score > 50 ? 'bg-yellow-400' : 'bg-red-400'}`} style={{ width: `${candidate.ai_score}%` }}></div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-500 font-medium">
                      {new Date(candidate.applied_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}