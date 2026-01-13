import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>Master the SAT with <span className="accent">Intelligence.</span></h1>
                    <p>Personalized tutoring, premium resources, and a strategic approach to your dream score.</p>
                    <div className="hero-btns">
                        <a href="#resources" className="btn-primary">Explore Resources</a>
                        <a href="#features" className="btn-secondary">Meet Tutors</a>
                    </div>
                </motion.div>
                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="abstract-shape"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
