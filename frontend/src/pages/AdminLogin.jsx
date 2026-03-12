import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';

const AdminLogin = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            sessionStorage.setItem('admin_auth', 'true');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid password. Access denied.');
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="bg-slate-900 px-8 py-6 text-center">
                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                            <Lock className="h-5 w-5 text-white" />
                        </div>
                        <h1 className="text-white font-bold text-base">Admin Access</h1>
                        <p className="text-slate-400 text-xs mt-0.5">Examination Control Panel</p>
                    </div>

                    <form onSubmit={handleLogin} className="p-8 space-y-5">
                        {error && (
                            <div className="flex gap-2 bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3 rounded-xl">
                                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}
                        <div className="space-y-1.5">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                Admin Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Enter password"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm font-medium placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all"
                                autoFocus
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-slate-900 hover:bg-slate-700 text-white font-bold py-3.5 rounded-xl text-sm transition-all active:scale-[0.98]"
                        >
                            Access Dashboard
                        </button>
                    </form>
                </div>
                <p className="text-center text-xs text-slate-400 mt-6">
                    Student Portal &nbsp;·&nbsp; <a href="/" className="hover:text-slate-700">Back to Home</a>
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;
