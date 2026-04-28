import { useEffect, useState } from "react";
import axios from "axios";

// A direct instance to ignore auth tokens for public endpoints if preferred, or just rely on backend AllowAny
const publicApi = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export default function Candidates() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  
  const [formData, setFormData] = useState({
    jobId: "",
    name: "",
    email: "",
    resume: null,
  });

  useEffect(() => {
    // Fetch public jobs list
    const fetchJobs = async () => {
      try {
        const res = await publicApi.get("jobs/");
        setJobs(res.data);
      } catch (err) {
        console.error("Failed to load jobs", err);
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    
    const form = new FormData();
    form.append("job", formData.jobId);
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("resume", formData.resume);

    try {
      await publicApi.post("candidates/", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccessMsg("Application submitted successfully! Our AI is parsing your resume.");
      setFormData({ jobId: "", name: "", email: "", resume: null });
      // Reset file input manually
      document.getElementById('resume-upload').value = "";
    } catch (err) {
      alert("Failed to submit application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 px-4 animate-in fade-in duration-500">
      <div className="glass-card p-10 rounded-3xl relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply opacity-20 filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply opacity-20 filter blur-3xl"></div>

        <div className="relative z-10 text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Join the <span className="text-gradient">Team</span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">Apply for an open position and let our AI match your skills!</p>
        </div>
        
        {successMsg && (
          <div className="relative z-10 bg-green-500/10 border border-green-500/30 backdrop-blur-md rounded-2xl p-5 mb-8 flex items-start space-x-3 animate-in slide-in-from-top-2">
            <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-green-800 font-bold leading-tight pt-1">{successMsg}</p>
          </div>
        )}

        <form onSubmit={handleApply} className="relative z-10 space-y-6">
          <div className="space-y-1">
            <label className="block text-sm font-bold text-slate-700 ml-1">Select Job</label>
            <div className="relative">
              <select
                required
                value={formData.jobId}
                onChange={(e) => setFormData({ ...formData, jobId: e.target.value })}
                className="block w-full pl-4 pr-10 py-3.5 bg-slate-50/80 border border-slate-200 focus:bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 rounded-xl transition-all font-medium appearance-none"
              >
                <option value="" disabled>-- Which role are you applying for? --</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} • {job.experience_required} yrs exp
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="block w-full px-4 py-3.5 bg-slate-50/80 border border-slate-200 focus:bg-white text-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all font-medium placeholder-slate-400"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="block w-full px-4 py-3.5 bg-slate-50/80 border border-slate-200 focus:bg-white text-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all font-medium placeholder-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-bold text-slate-700 ml-1">Upload Resume</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-colors group cursor-pointer relative">
              <div className="space-y-2 text-center pointer-events-none">
                <svg className="mx-auto h-10 w-10 text-indigo-400 group-hover:text-indigo-500 transition-colors" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-slate-600 justify-center">
                  <span className="relative cursor-pointer bg-white rounded-md font-bold text-indigo-600 hover:text-indigo-500 pointer-events-auto px-1">
                    <span>Upload a file</span>
                  </span>
                  <p className="pl-1 font-medium">or drag and drop</p>
                </div>
                <p className="text-xs text-slate-500 font-medium">PDF or DOCX up to 10MB</p>
              </div>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.docx"
                required
                onChange={(e) => setFormData({ ...formData, resume: e.target.files[0] })}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            {formData.resume && (
              <p className="text-xs font-bold text-indigo-600 mt-2 px-2 flex items-center">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                {formData.resume.name} selected
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center py-4 px-4 rounded-xl text-sm font-bold text-white transition-all duration-300 shadow-lg ${
                loading ? "bg-indigo-400 cursor-not-allowed shadow-none" : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
              }`}
            >
              {loading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Processing Application Engine...
                </div>
              ) : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
