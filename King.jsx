import React, { useState } from 'react';

const reactLogo =
    'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        alert(`Email: ${email}\nPassword: ${password}`);
    };

    return (
        <div style={{
            maxWidth: 350,
            margin: '40px auto',
            padding: 24,
            border: '1px solid #ddd',
            borderRadius: 8,
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            textAlign: 'center',
            background: '#fff'
        }}>
            <img src={reactLogo} alt="React Logo" style={{ width: 64, marginBottom: 16 }} />
            <h2 style={{ marginBottom: 24 }}>Login</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 16 }}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        required
                        onChange={e => setEmail(e.target.value)}
                        style={{
                            width: '100%',
                            padding: 8,
                            borderRadius: 4,
                            border: '1px solid #ccc'
                        }}
                    />
                </div>
                <div style={{ marginBottom: 24 }}>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        required
                        onChange={e => setPassword(e.target.value)}
                        style={{
                            width: '100%',
                            padding: 8,
                            borderRadius: 4,
                            border: '1px solid #ccc'
                        }}
                    />
                </div>
                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: 10,
                        borderRadius: 4,
                        border: 'none',
                        background: '#61dafb',
                        color: '#222',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    Login
                </button>
            </form>
        </div>
    );
}