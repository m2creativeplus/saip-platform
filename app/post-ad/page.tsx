"use client";
import Link from "next/link";
import { useState } from "react";
import { Car, Upload, MapPin, DollarSign, Phone, CheckCircle2 } from "lucide-react";
import AuthHeaderNav from "@/components/AuthHeaderNav";

const CITIES = ["Hargeisa", "Berbera", "Burco", "Borama", "Gabiley", "Erigavo", "Zeila"];
const MAKES = ["Toyota", "Nissan", "Land Rover", "Mitsubishi", "Isuzu", "Mercedes", "BMW", "Hyundai", "KIA", "Suzuki"];

export default function PostAdPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    make: "", model: "", year: "", color: "", priceUsd: "",
    location: "", city: "Hargeisa", sellerPhone: "", rawText: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // POST to Convex HTTP endpoint via API route
    const res = await fetch("/api/submit-listing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, source: "manual", images: [] })
    });
    if (res.ok) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-white gap-6 p-8">
        <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
          <CheckCircle2 size={40} className="text-[#D4AF37]" />
        </div>
        <h1 className="text-3xl font-bold font-outfit">Listing Submitted</h1>
        <p className="text-zinc-400 text-center max-w-md">Your vehicle has been submitted to the SAIP intelligence pipeline. Our agents will verify and enrich the listing within 24 hours.</p>
        <div className="flex gap-4">
          <Link href="/marketplace" className="px-6 py-3 bg-[#D4AF37] text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors">Browse Marketplace</Link>
          <Link href="/" className="px-6 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-colors">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/" className="nav-logo">🚗 SAIP <span>.sl</span></Link>
          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/marketplace">Marketplace</Link></li>
            <li><Link href="/directory">Directory</Link></li>
            <li><Link href="/admin">Dashboard</Link></li>
            <li><AuthHeaderNav /></li>
          </ul>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <p className="text-[#D4AF37] font-mono text-xs uppercase tracking-widest mb-2">SAIP Marketplace</p>
          <h1 className="text-4xl font-bold font-outfit">Post a Vehicle Ad</h1>
          <p className="text-zinc-400 mt-2">List your vehicle on Somaliland&apos;s most intelligent automotive platform. Our AI agents will verify and value your listing automatically.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-[#0D0D0E] border border-white/5 rounded-2xl p-6 space-y-4">
            <h2 className="font-outfit font-bold text-lg flex items-center gap-2">
              <Car size={20} className="text-[#D4AF37]" /> Vehicle Details
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Make</label>
                <select value={form.make} onChange={e => setForm({...form, make: e.target.value})}
                  className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" required>
                  <option value="">Select Make</option>
                  {MAKES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Model</label>
                <input type="text" placeholder="e.g. Land Cruiser" value={form.model} onChange={e => setForm({...form, model: e.target.value})}
                  className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" required />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Year</label>
                <input type="number" placeholder="2020" min="1990" max="2026" value={form.year} onChange={e => setForm({...form, year: e.target.value})}
                  className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" required />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Color</label>
                <input type="text" placeholder="White, Black, Silver..." value={form.color} onChange={e => setForm({...form, color: e.target.value})}
                  className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Description</label>
              <textarea rows={4} placeholder="Describe your vehicle — condition, mileage, special features..." value={form.rawText} onChange={e => setForm({...form, rawText: e.target.value})}
                className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none resize-none" required />
            </div>
          </div>

          <div className="bg-[#0D0D0E] border border-white/5 rounded-2xl p-6 space-y-4">
            <h2 className="font-outfit font-bold text-lg flex items-center gap-2">
              <DollarSign size={20} className="text-[#D4AF37]" /> Pricing & Location
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Price (USD)</label>
                <input type="number" placeholder="15000" min="500" value={form.priceUsd} onChange={e => setForm({...form, priceUsd: e.target.value})}
                  className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" required />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">City</label>
                <select value={form.city} onChange={e => setForm({...form, city: e.target.value})}
                  className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none">
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Exact Location</label>
              <input type="text" placeholder="Neighbourhood or landmark" value={form.location} onChange={e => setForm({...form, location: e.target.value})}
                className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" />
            </div>
          </div>

          <div className="bg-[#0D0D0E] border border-white/5 rounded-2xl p-6 space-y-4">
            <h2 className="font-outfit font-bold text-lg flex items-center gap-2">
              <Phone size={20} className="text-[#D4AF37]" /> Contact Details
            </h2>
            <div>
              <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Phone / WhatsApp</label>
              <input type="tel" placeholder="+252 63..." value={form.sellerPhone} onChange={e => setForm({...form, sellerPhone: e.target.value})}
                className="w-full bg-[#050505] border border-white/10 text-white rounded-lg px-4 py-3 focus:border-[#D4AF37] outline-none" required />
            </div>
          </div>

          <div className="bg-[#0D0D0E] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-4 p-4 border border-white/5 rounded-xl text-zinc-500">
              <Upload size={24} />
              <div>
                <p className="text-sm font-medium text-zinc-300">Photo Upload</p>
                <p className="text-xs text-zinc-500">Photo upload coming soon. Our agents will source images from social media if you provide the original post URL.</p>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-[#D4AF37] hover:bg-yellow-400 text-black font-bold text-lg rounded-xl transition-all hover:-translate-y-1 shadow-[0_0_30px_rgba(212,175,55,0.2)]">
            Submit to SAIP Intelligence Pipeline →
          </button>
        </form>
      </main>
    </div>
  );
}
