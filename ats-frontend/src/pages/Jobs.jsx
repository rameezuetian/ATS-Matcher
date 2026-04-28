import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    required_skills: "",
    experience_required: 0,
  });

  const fetchJobs = async () => {
    try {
      const res = await api.get("jobs/");
      setJobs(res.data);
    } catch (err) {
      console.error("Failed to fetch jobs", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("jobs/", formData);
      setShowModal(false);
      setFormData({ title: "", description: "", required_skills: "", experience_required: 0 });
      fetchJobs();
    } catch (err) {
      alert("Failed to create job");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center glass-card px-8 py-8 rounded-3xl relative overflow-hidden">
        <div className="absolute -bottom-8 left-0 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply opacity-10 filter blur-xl"></div>
        <div className="relative z-10 mb-4 sm:mb-0">
          <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Active <span className="text-gradient">Listings</span></h3>
          <p className="mt-2 text-base text-slate-500 font-medium">Manage all your currently open roles.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="relative z-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          + Create New Job
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <div key={job.id} className="glass-card flex flex-col justify-between rounded-3xl p-6 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-bl-full transition-transform duration-500 group-hover:scale-110"></div>
            
            <div className="relative z-10">
              <h4 className="text-xl font-extrabold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors duration-300">{job.title}</h4>
              <div className="mt-3 text-sm text-slate-500 line-clamp-3 font-medium leading-relaxed">{job.description}</div>
              
              <div className="mt-5 flex items-center space-x-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100">
                  <svg className="mr-1.5 h-3 w-3 text-blue-500" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
                  {job.experience_required}+ Yrs Exp
                </span>
              </div>
              
              <div className="mt-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {job.required_skills.split(',').slice(0, 3).map((skill, idx) => (
                     <span key={idx} className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-md truncate max-w-[100px] border border-slate-200">
                        {skill.trim()}
                     </span>
                  ))}
                  {job.required_skills.split(',').length > 3 && (
                     <span className="px-2.5 py-1 text-xs font-semibold text-slate-400">+{job.required_skills.split(',').length - 3}</span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center relative z-10">
              <span className="text-xs font-semibold text-slate-400">ID: #{job.id}</span>
              <span className="text-xs font-semibold text-slate-400">Created {new Date(job.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
        {jobs.length === 0 && (
           <div className="col-span-full text-center py-12 glass-card rounded-3xl">
             <p className="text-slate-500 font-medium">No open positions yet. Create one to start recruiting!</p>
           </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-8 mx-4 transform transition-all animate-in zoom-in-95 duration-200 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-6 tracking-tight">Post a <span className="text-gradient">New Role</span></h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Job Title</label>
                  <input type="text" name="title" required value={formData.title} onChange={handleChange} className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium text-slate-800" placeholder="e.g. Senior Frontend Developer"/>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
                  <textarea name="description" required rows="4" value={formData.description} onChange={handleChange} className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium text-slate-800" placeholder="Brief details about the role..."></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Required Skills (comma separated)</label>
                  <input type="text" name="required_skills" placeholder="e.g. React, Tailwind, Next.js" required value={formData.required_skills} onChange={handleChange} className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium text-slate-800" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Experience Required (Years)</label>
                  <input type="number" name="experience_required" min="0" required value={formData.experience_required} onChange={handleChange} className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium text-slate-800" placeholder="0" />
                </div>
                <div className="flex justify-end pt-4 space-x-3 border-t border-slate-100 mt-6">
                  <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-indigo-500/30 hover:-translate-y-0.5 transition-all">
                    Publish Job
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
