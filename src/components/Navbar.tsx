import { motion } from 'framer-motion';

interface NavbarProps {
    onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
    return (
        <motion.nav
            className="navbar glass"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container nav-content">
                <div className="logo">
                    <span className="logo-text">SAT<span className="accent">Wise</span></span>
                </div>
                <ul className="nav-links">
                    <li>
                        <a
                            href="#home"
                            onClick={(e) => {
                                if (onLogout) {
                                    e.preventDefault();
                                    onLogout();
                                }
                            }}
                        >
                            Home
                        </a>
                    </li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#resources">Resources</a></li>
                </ul>
                <button className="cta-button">Get Started</button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
