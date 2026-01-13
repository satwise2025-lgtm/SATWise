import { motion } from 'framer-motion';
import { BookOpen, Video, Award, Target, Users, Zap } from 'lucide-react';

const bentoItems = [
    {
        title: "1-on-1 Tutoring",
        description: "Personalized strategy sessions tailored to your weak points.",
        icon: <Users className="icon-blue" />,
        className: "bento-large",
    },
    {
        title: "Video Lessons",
        description: "High-definition recorded content on all SAT topics.",
        icon: <Video className="icon-blue" />,
        className: "bento-small",
    },
    {
        title: "Practice Tests",
        description: "Full-length mock exams with detailed analytics.",
        icon: <Target className="icon-blue" />,
        className: "bento-medium",
    },
    {
        title: "Expert Material",
        description: "Curated PDFs and guides from top 1% scorers.",
        icon: <BookOpen className="icon-blue" />,
        className: "bento-small",
    },
    {
        title: "Guaranteed Growth",
        description: "Most students see a 200+ point increase.",
        icon: <Award className="icon-blue" />,
        className: "bento-medium",
    },
    {
        title: "Fast Results",
        description: "Accelerated programs for upcoming test dates.",
        icon: <Zap className="icon-blue" />,
        className: "bento-small",
    }
];

const BentoGrid = () => {
    return (
        <section className="bento-section" id="features">
            <div className="container">
                <div className="section-header">
                    <h2>Why <span className="accent">SATWise?</span></h2>
                    <p>The modern approach to standardized testing.</p>
                </div>
                <div className="bento-grid">
                    {bentoItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className={`bento-item ${item.className} glass`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="bento-content">
                                <div className="bento-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BentoGrid;
