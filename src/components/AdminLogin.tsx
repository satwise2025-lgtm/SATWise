import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

interface AdminLoginProps {
    onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would be a secure check. For now, it's a simple mock.
        if (password === 'satwise2025') {
            onLogin();
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    return (
        <div className="admin-login-overlay">
            <motion.div
                className="admin-login-card glass"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <div className="lock-icon">
                    <Lock size={40} />
                </div>
                <h2>Admin Access</h2>
                <p>Please enter the administrator password to continue.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={error ? 'error' : ''}
                    />
                    {error && <span className="error-text">Incorrect password. Try again.</span>}
                    <button type="submit" className="btn-primary">Authenticate</button>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
