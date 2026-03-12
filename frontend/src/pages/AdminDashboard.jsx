import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, CheckCircle2, AlertCircle, LogOut, User, BookOpen } from 'lucide-react';
import axios from 'axios';

const API = 'http://localhost:5000';

const emptySubject = { subjectCode: '', subjectName: '', internalMarks: '', externalMarks: '' };

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);
    const [photoFile, setPhotoFile] = useState(null);

    const [student, setStudent] = useState({
        name: '', rollNumber: '', course: '', academicYear: '', photo: ''
    });

    const [result, setResult] = useState({
        semester: '1', subjects: [{ ...emptySubject }]
    });

    useEffect(() => {
        if (sessionStorage.getItem('admin_auth') !== 'true') {
            navigate('/admin');
        }
    }, [navigate]);

    const showToast = (type, msg) => {
        setToast({ type, msg });
        setTimeout(() => setToast(null), 4000);
    };

    const handleStudentChange = (field, value) => {
        setStudent(prev => ({ ...prev, [field]: value }));
    };

    const handleSubjectChange = (idx, field, value) => {
        setResult(prev => {
            const subjects = [...prev.subjects];
            subjects[idx] = { ...subjects[idx], [field]: value };
            return { ...prev, subjects };
        });
    };

    const addSubject = () => {
        setResult(prev => ({ ...prev, subjects: [...prev.subjects, { ...emptySubject }] }));
    };

    const removeSubject = (idx) => {
        setResult(prev => ({ ...prev, subjects: prev.subjects.filter((_, i) => i !== idx) }));
    };

    const gradeFor = (total) => {
        const t = Number(total);
        if (t >= 90) return 'A+';
        if (t >= 80) return 'A';
        if (t >= 70) return 'B+';
        if (t >= 60) return 'B';
        if (t >= 50) return 'C';
        if (t >= 35) return 'D';
        return 'F';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (result.subjects.length === 0) { showToast('error', 'Add at least one subject.'); return; }

        const subjects = result.subjects.map(s => {
            const total = Number(s.internalMarks) + Number(s.externalMarks);
            return { ...s, internalMarks: Number(s.internalMarks), externalMarks: Number(s.externalMarks), total, grade: gradeFor(total) };
        });

        const totalMarks = subjects.reduce((a, s) => a + s.total, 0);
        const maxMarks = subjects.length * 100;
        const percentage = parseFloat(((totalMarks / maxMarks) * 100).toFixed(2));
        const cgpa = parseFloat((percentage / 9.5).toFixed(2));
        const status = subjects.every(s => s.total >= 35) ? 'Pass' : 'Fail';

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('password', 'admin123');
            formData.append('studentData', JSON.stringify(student));
            formData.append('resultData', JSON.stringify({ semester: Number(result.semester), subjects, totalMarks, percentage, cgpa, status }));

            if (photoFile) {
                formData.append('photoFile', photoFile);
            }

            await axios.post(`${API}/api/admin/add-result`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            showToast('success', `Result for ${student.name} (${student.rollNumber}) added successfully.`);
            setStudent({ name: '', rollNumber: '', course: '', academicYear: '', photo: '' });
            setResult({ semester: '1', subjects: [{ ...emptySubject }] });
            setPhotoFile(null);
        } catch (err) {
            showToast('error', err.response?.data?.message || 'Failed to save. Check all fields.');
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        sessionStorage.removeItem('admin_auth');
        navigate('/admin');
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-50 py-10 px-4">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg text-sm font-medium border ${toast.type === 'success'
                    ? 'bg-white border-emerald-200 text-emerald-700'
                    : 'bg-white border-red-200 text-red-600'
                    }`}>
                    {toast.type === 'success'
                        ? <CheckCircle2 className="h-4 w-4 shrink-0" />
                        : <AlertCircle className="h-4 w-4 shrink-0" />}
                    {toast.msg}
                </div>
            )}

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Admin Dashboard</h1>
                        <p className="text-slate-400 text-sm mt-0.5">Add student result data to the system</p>
                    </div>
                    <button onClick={logout} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 border border-slate-200 bg-white px-4 py-2 rounded-xl transition-all font-medium">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Student Info */}
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
                            <User className="h-4 w-4 text-slate-400" />
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Student Information</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { field: 'name', label: 'Full Name', placeholder: 'e.g. John Doe' },
                                { field: 'rollNumber', label: 'Roll Number', placeholder: 'e.g. 21CS001' },
                                { field: 'course', label: 'Programme', placeholder: 'e.g. B.Tech Computer Science' },
                                { field: 'academicYear', label: 'Academic Year', placeholder: 'e.g. 2021-2025' },
                            ].map(({ field, label, placeholder }) => (
                                <div key={field} className="space-y-1.5">
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">{label}</label>
                                    <input
                                        type="text"
                                        value={student[field]}
                                        onChange={e => handleStudentChange(field, e.target.value)}
                                        placeholder={placeholder}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm font-medium placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all"
                                    />
                                </div>
                            ))}
                            {/* Photo Upload */}
                            <div className="space-y-1.5 sm:col-span-2">
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                    Student Photo (Direct Upload)
                                </label>
                                <div className="flex gap-4 items-center">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setPhotoFile(e.target.files[0])}
                                        className="flex-1 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 text-slate-500 text-xs font-medium file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:uppercase file:tracking-widest file:bg-slate-900 file:text-white hover:border-slate-400 transition-all cursor-pointer"
                                    />
                                    {student.photo && !photoFile && (
                                        <div className="text-[10px] text-slate-400 font-medium truncate max-w-[200px]">
                                            URL Active: {student.photo}
                                        </div>
                                    )}
                                    {photoFile && (
                                        <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest flex items-center gap-1">
                                            <CheckCircle2 className="h-3 w-3" /> Ready
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Result Info */}
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <BookOpen className="h-4 w-4 text-slate-400" />
                                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Result Details</h2>
                            </div>
                            <div className="flex items-center gap-3">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Semester</label>
                                <select
                                    value={result.semester}
                                    onChange={e => setResult(prev => ({ ...prev, semester: e.target.value }))}
                                    className="px-3 py-2 rounded-xl border border-slate-200 text-slate-900 text-sm font-medium bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all"
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map(s => <option key={s} value={s}>Semester {s}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="p-6 space-y-3">
                            {/* Table Header */}
                            <div className="grid grid-cols-12 gap-3 px-1">
                                <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Code</div>
                                <div className="col-span-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Subject Name</div>
                                <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Internal</div>
                                <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">External</div>
                                <div className="col-span-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Total</div>
                                <div className="col-span-1"></div>
                            </div>

                            {result.subjects.map((sub, idx) => {
                                const total = Number(sub.internalMarks || 0) + Number(sub.externalMarks || 0);
                                return (
                                    <div key={idx} className="grid grid-cols-12 gap-3 items-center bg-slate-50/60 rounded-xl p-3 border border-slate-100">
                                        <div className="col-span-2">
                                            <input type="text" value={sub.subjectCode} onChange={e => handleSubjectChange(idx, 'subjectCode', e.target.value)} placeholder="CS101" required
                                                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-slate-900 text-sm font-mono placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all" />
                                        </div>
                                        <div className="col-span-4">
                                            <input type="text" value={sub.subjectName} onChange={e => handleSubjectChange(idx, 'subjectName', e.target.value)} placeholder="Mathematics" required
                                                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-slate-900 text-sm placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all" />
                                        </div>
                                        <div className="col-span-2">
                                            <input type="number" value={sub.internalMarks} onChange={e => handleSubjectChange(idx, 'internalMarks', e.target.value)} placeholder="0–30" min="0" max="30" required
                                                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-slate-900 text-sm placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all" />
                                        </div>
                                        <div className="col-span-2">
                                            <input type="number" value={sub.externalMarks} onChange={e => handleSubjectChange(idx, 'externalMarks', e.target.value)} placeholder="0–70" min="0" max="70" required
                                                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-slate-900 text-sm placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all" />
                                        </div>
                                        <div className="col-span-1 text-center">
                                            <span className={`text-sm font-bold ${total >= 35 ? 'text-emerald-600' : 'text-red-500'}`}>
                                                {total > 0 ? total : '—'}
                                            </span>
                                        </div>
                                        <div className="col-span-1 flex justify-center">
                                            {result.subjects.length > 1 && (
                                                <button type="button" onClick={() => removeSubject(idx)}
                                                    className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                            <button type="button" onClick={addSubject}
                                className="w-full flex items-center justify-center gap-2 py-2.5 border border-dashed border-slate-300 text-slate-400 hover:border-slate-400 hover:text-slate-600 rounded-xl text-sm font-medium transition-all">
                                <Plus className="h-4 w-4" />
                                Add Subject
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button type="submit" disabled={loading}
                        className="w-full bg-slate-900 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl text-sm transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2">
                        {loading ? (
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                        ) : <CheckCircle2 className="h-4 w-4" />}
                        {loading ? 'Saving...' : 'Save Result to Database'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;
