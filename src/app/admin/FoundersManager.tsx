"use client";

import { useState, useEffect } from "react";
import { Card, Button, Crewmate } from "@/components";

type Founder = {
  id: number;
  name: string;
  photo_url: string;
  bio: string;
  is_impostor: number;
  status: "active" | "ejected";
  ejected_round: number | null;
};

export default function FoundersManager() {
  const [founders, setFounders] = useState<Founder[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState<Founder | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [isImpostor, setIsImpostor] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchFounders();
  }, []);

  async function fetchFounders() {
    const res = await fetch("/api/admin/founders");
    const data = await res.json();
    setFounders(data.founders || []);
    setLoading(false);
  }

  function handleEdit(founder: Founder) {
    setIsEditing(founder);
    setName(founder.name);
    setBio(founder.bio);
    setIsImpostor(founder.is_impostor === 1);
    setFile(null);
    setIsAdding(false);
  }

  function handleAdd() {
    setIsAdding(true);
    setIsEditing(null);
    setName("");
    setBio("");
    setIsImpostor(false);
    setFile(null);
  }

  function cancelForm() {
    setIsAdding(false);
    setIsEditing(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setUploading(true);

    let photo_url = isEditing?.photo_url || "";

    // Upload photo if new file selected
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();
      if (uploadData.url) {
        photo_url = uploadData.url;
      }
    }

    const payload = {
      id: isEditing?.id,
      name,
      bio,
      photo_url,
      is_impostor: isImpostor ? 1 : 0,
      status: isEditing?.status || "active",
      ejected_round: isEditing?.ejected_round || null,
    };

    const method = isEditing ? "PUT" : "POST";

    await fetch("/api/admin/founders", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setUploading(false);
    cancelForm();
    fetchFounders();
  }

  async function toggleImpostor(founder: Founder) {
    const newValue = founder.is_impostor === 1 ? 0 : 1;
    if (newValue === 1) {
      const currentCount = founders.filter(f => f.is_impostor === 1).length;
      if (currentCount >= 3) {
        alert("Maximum of 3 impostors allowed. Remove one first.");
        return;
      }
      if (!confirm(`Mark ${founder.name} as an Impostor?`)) {
        return;
      }
    }

    await fetch("/api/admin/founders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...founder,
        is_impostor: newValue,
      }),
    });
    fetchFounders();
  }

  async function handleDelete(founder: Founder) {
    if (!confirm(`Are you sure you want to permanently delete "${founder.name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch("/api/admin/founders", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: founder.id }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Failed to delete" }));
        alert(`Error: ${err.error || "Failed to delete"}`);
      } else {
        if (isEditing?.id === founder.id) {
          cancelForm();
        }
        fetchFounders();
      }
    } catch {
      alert("Network error while deleting founder.");
    }
  }

  if (loading) return <div className="text-crew-white">Loading roster...</div>;

  const impostorCount = founders.filter(f => f.is_impostor === 1).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-display font-bold text-crew-white">Founder Roster</h2>
          <span className={`text-xs font-display font-bold px-2 py-1 rounded-full ${
            impostorCount >= 3 ? 'bg-crew-red/20 text-crew-red' : 'bg-space-600 text-crew-white/50'
          }`}>
            🔴 {impostorCount}/3 Impostors
          </span>
        </div>
        <Button size="sm" onClick={handleAdd}>+ Add Founder</Button>
      </div>

      {(isAdding || isEditing) && (
        <Card title={isAdding ? "Add Founder" : "Edit Founder"} className="mb-6 border-crew-cyan">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-display text-crew-white/50 mb-1">Name</label>
              <input 
                type="text" 
                required 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="w-full px-3 py-2 bg-space-800 border border-glass-border rounded-lg text-crew-white"
              />
            </div>
            <div>
              <label className="block text-xs font-display text-crew-white/50 mb-1">Bio</label>
              <textarea 
                value={bio} 
                onChange={e => setBio(e.target.value)}
                className="w-full px-3 py-2 bg-space-800 border border-glass-border rounded-lg text-crew-white h-24"
              />
            </div>
            <div>
              <label className="block text-xs font-display text-crew-white/50 mb-1">Photo Upload</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={e => setFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-crew-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-space-600 file:text-crew-white hover:file:bg-space-500"
              />
              {isEditing?.photo_url && !file && (
                <p className="text-xs text-crew-cyan mt-1">Current photo: {isEditing.photo_url}</p>
              )}
            </div>
            <div className="flex items-center gap-3 p-3 bg-space-800 rounded-lg border border-crew-red/30">
              <input 
                type="checkbox" 
                id="is_impostor" 
                checked={isImpostor}
                onChange={e => setIsImpostor(e.target.checked)}
                className="w-5 h-5 accent-crew-red"
              />
              <label htmlFor="is_impostor" className="text-crew-white font-display text-sm">
                Mark as Impostor
              </label>
              {isImpostor && impostorCount >= 3 && (!isEditing || isEditing.is_impostor !== 1) && (
                <span className="text-xs text-crew-orange ml-auto">
                  ⚠️ Already 3 impostors assigned — save will be rejected.
                </span>
              )}
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button type="button" variant="ghost" onClick={cancelForm} disabled={uploading}>Cancel</Button>
              <Button type="submit" variant="primary" disabled={uploading}>
                {uploading ? "Saving..." : "Save Founder"}
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {founders.map((founder) => (
          <div key={founder.id} className={`relative p-4 rounded-xl border ${founder.status === 'ejected' ? 'bg-space-900/80 border-crew-red/30 opacity-75' : 'bg-space-600/50 border-glass-border'} flex flex-col items-center text-center`}>
            {founder.is_impostor === 1 && (
              <div className="absolute top-2 right-2 bg-crew-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Impostor</div>
            )}
            <div className="w-20 h-20 rounded-full overflow-hidden mb-3 bg-space-800 border-2 border-glass-border flex items-center justify-center">
              {founder.photo_url ? (
                <img src={founder.photo_url} alt={founder.name} className="w-full h-full object-cover" />
              ) : (
                <Crewmate color={founder.is_impostor ? "red" : "blue"} size={40} />
              )}
            </div>
            <h3 className="font-display font-bold text-crew-white leading-tight">{founder.name}</h3>
            <p className="text-xs text-crew-white/50 mt-1 line-clamp-2">{founder.bio}</p>
            
            <div className="mt-4 w-full space-y-2">
              <div className="flex justify-between items-center">
                <span className={`text-[10px] uppercase tracking-wider font-bold ${founder.status === 'active' ? 'text-crew-cyan' : 'text-crew-red'}`}>
                  {founder.status}
                </span>
                <div className="flex gap-2.5 items-center">
                  <button 
                    onClick={() => handleEdit(founder)}
                    className="text-xs text-crew-white/70 hover:text-white underline decoration-crew-white/30 transition-colors"
                  >
                    Edit
                  </button>
                  <span className="text-crew-white/20 text-xs">•</span>
                  <button 
                    onClick={() => handleDelete(founder)}
                    className="text-xs text-crew-red/80 hover:text-crew-red hover:underline font-bold transition-colors"
                    title="Delete founder"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <button
                onClick={() => toggleImpostor(founder)}
                className={`w-full text-xs py-1.5 rounded-lg border transition-colors font-display font-bold uppercase tracking-wider ${
                  founder.is_impostor === 1
                    ? 'bg-crew-red/20 border-crew-red text-crew-red hover:bg-crew-red/30'
                    : 'bg-space-800 border-glass-border text-crew-white/50 hover:border-crew-red hover:text-crew-red'
                }`}
              >
                {founder.is_impostor === 1 ? '🔴 Impostor' : 'Mark Impostor'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
