import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Video, FileText, Link } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Resource {
    id: string;
    title: string;
    type: 'video' | 'document';
    category: 'math' | 'reading';
    url: string;
    thumbnail?: string;
    created_at?: string;
}

const AdminDashboard = () => {
    const [resources, setResources] = useState<Resource[]>([]);
    const [title, setTitle] = useState('');
    const [type, setType] = useState<'video' | 'document'>('video');
    const [category, setCategory] = useState<'math' | 'reading'>('math');
    const [url, setUrl] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    // Load from Supabase
    const fetchResources = async () => {
        const { data, error } = await supabase
            .from('resources')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Error fetching resources:", error);
        } else {
            setResources(data || []);
        }
    };

    useEffect(() => {
        fetchResources();

        // Optional: Real-time updates
        const subscription = supabase
            .channel('resources_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'resources' }, () => {
                fetchResources();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, []);

    const handleAddResource = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("Please enter a title.");
            return;
        }

        if (!url) {
            alert("Please enter a URL (YouTube or Google Drive link).");
            return;
        }

        setIsProcessing(true);

        const thumbnail = type === 'video'
            ? `https://img.youtube.com/vi/${url.split('v=')[1]?.split('&')[0] || url.split('/').pop()}/maxresdefault.jpg`
            : 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400';

        const { error } = await supabase
            .from('resources')
            .insert([
                {
                    title: title.trim(),
                    type,
                    category,
                    url,
                    thumbnail
                }
            ]);

        if (error) {
            console.error("Error adding resource:", error);
            alert(`Error: ${error.message}`);
        } else {
            setTitle('');
            setUrl('');
            alert('Resource added successfully to Supabase!');
        }

        setIsProcessing(false);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this resource?')) {
            const { error } = await supabase
                .from('resources')
                .delete()
                .eq('id', id);

            if (error) {
                console.error("Error deleting resource:", error);
                alert(`Error: ${error.message}`);
            }
        }
    };

    return (
        <div className="admin-dashboard container">
            <div className="admin-header">
                <h2>Tutor <span className="accent">Dashboard</span></h2>
                <p>Manage SATWise resources via Supabase Cloud.</p>
            </div>

            <div className="admin-content-grid">
                <motion.div
                    className="upload-card glass"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h3>Add New Resource</h3>
                    <form onSubmit={handleAddResource}>
                        <input
                            type="text"
                            placeholder="Resource Title (e.g. March 2024 SAT Math)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <select value={type} onChange={(e) => setType(e.target.value as 'video' | 'document')}>
                            <option value="video">YouTube Video</option>
                            <option value="document">External Document (PDF/Drive Link)</option>
                        </select>
                        <select value={category} onChange={(e) => setCategory(e.target.value as 'math' | 'reading')}>
                            <option value="math">Math</option>
                            <option value="reading">Reading</option>
                        </select>

                        <div className="url-input-group">
                            <Link size={18} className="input-icon" />
                            <input
                                type="text"
                                placeholder={type === 'video' ? "Paste YouTube Link" : "Paste Google Drive/Dropbox Link"}
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="cta-button"
                            style={{ width: '100%', marginTop: '1.5rem' }}
                            disabled={isProcessing}
                        >
                            {isProcessing ? "Adding..." : "Add Resource"}
                        </button>
                    </form>
                </motion.div>

                <div className="admin-list">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3>Current Resources ({resources.length})</h3>
                    </div>

                    {resources.length === 0 ? (
                        <p style={{ textAlign: 'center', padding: '2rem', opacity: 0.5 }}>No resources found in Supabase.</p>
                    ) : (
                        resources.map((res) => (
                            <motion.div
                                key={res.id}
                                className="admin-resource-item glass"
                                layout
                            >
                                <div className="res-meta">
                                    {res.type === 'video' ? <Video className="icon-blue" /> : <FileText className="icon-blue" />}
                                    <div>
                                        <strong>{res.title}</strong>
                                        <br />
                                        <small className="accent">{res.category}</small>
                                    </div>
                                </div>
                                <button onClick={() => handleDelete(res.id)} className="delete-btn" title="Delete">
                                    <Trash2 size={20} />
                                </button>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
