import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Youtube, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Resource {
    id: string;
    title: string;
    type: 'video' | 'document';
    category: 'math' | 'reading';
    url: string;
    thumbnail?: string;
}

const ResourceGallery = () => {
    const [resources, setResources] = useState<Resource[]>([]);
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'all' | 'math' | 'reading'>('all');
    const [loading, setLoading] = useState(true);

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
        setLoading(false);
    };

    useEffect(() => {
        fetchResources();

        // Real-time updates for the gallery as well
        const subscription = supabase
            .channel('gallery_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'resources' }, () => {
                fetchResources();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, []);

    const filteredResources = activeTab === 'all'
        ? resources
        : resources.filter(r => r.category === activeTab);

    const getEmbedUrl = (url: string) => {
        if (!url) return "";
        if (url.includes('embed')) return url;
        if (url.includes('watch?v=')) return url.replace('watch?v=', 'embed/');
        if (url.includes('youtu.be/')) return url.replace('youtu.be/', 'youtube.com/embed/');
        return url;
    };

    return (
        <section className="resources-page-section">
            <div className="container">
                <div className="section-header">
                    <h1>Free <span className="accent">Resources</span></h1>
                    <p>Unlock your potential with our curated study path from the cloud.</p>
                </div>

                <div className="filter-tabs">
                    <button
                        className={`filter-btn-all ${activeTab === 'all' ? 'active' : ''}`}
                        onClick={() => setActiveTab('all')}
                    >
                        All Resources
                    </button>
                    <button
                        className={activeTab === 'math' ? 'active' : ''}
                        onClick={() => setActiveTab('math')}
                    >
                        Math
                    </button>
                    <button
                        className={activeTab === 'reading' ? 'active' : ''}
                        onClick={() => setActiveTab('reading')}
                    >
                        Reading
                    </button>
                </div>

                {loading ? (
                    <div className="loading-state" style={{ textAlign: 'center', padding: '4rem' }}>
                        Loading resources...
                    </div>
                ) : resources.length === 0 ? (
                    <div className="empty-state" style={{ textAlign: 'center', padding: '4rem', opacity: 0.5 }}>
                        <p>No resources found in the cloud database.</p>
                    </div>
                ) : (
                    <motion.div layout className="resource-grid">
                        <AnimatePresence mode='popLayout'>
                            {filteredResources.map((res) => (
                                <motion.div
                                    layout
                                    key={res.id}
                                    className="resource-card glass"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div
                                        className="resource-thumb"
                                        style={{
                                            backgroundImage: `url(${res.thumbnail || 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400'})`,
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => res.type === 'video' ? setSelectedVideo(res.url) : window.open(res.url, '_blank')}
                                    >
                                        <div className="resource-overlay">
                                            <div className={res.type === 'video' ? "play-btn" : "download-btn"}>
                                                {res.type === 'video' ? <Youtube size={48} /> : <FileText size={48} />}
                                            </div>
                                        </div>
                                        <span className={`category-tag ${res.category}`}>
                                            {res.category}
                                        </span>
                                    </div>
                                    <div className="resource-info">
                                        <h3>{res.title}</h3>
                                        <span className={`tag ${res.type}`}>{res.type}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}

                <AnimatePresence>
                    {selectedVideo && (
                        <motion.div
                            className="modal-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedVideo(null)}
                        >
                            <motion.div
                                className="modal-content"
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.8 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button className="close-btn" onClick={() => setSelectedVideo(null)}>
                                    <X size={32} />
                                </button>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={getEmbedUrl(selectedVideo)}
                                    title="YouTube video player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default ResourceGallery;
