import { useState } from 'react';

export default function Login({ onLoggedIn }) {
    const [username, setUsername] = useState(import.meta.env.VITE_DEFAULT_EMAIL || '');
    const [password, setPassword] = useState(import.meta.env.VITE_DEFAULT_PASSWORD || '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try{
            await onLoggedIn({ username, password });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login">
            <h1 style={{ color: 'black' }}>Auth Demo - Login</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign in'}
                </button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </form>
        </div>
    );
};

