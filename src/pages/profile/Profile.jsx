import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import { examTypes, indianStates } from '../../data/mockData';
import { Save, User } from 'lucide-react';

export default function Profile() {
    const { user, updateProfile } = useAuth();
    const { targetExams } = useTargetExam();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        dob: user?.dob || '',
        gender: user?.gender || '',
        class: user?.class || '',
        targetExams: user?.targetExams || (user?.targetExam ? [user.targetExam] : []),
        targetYear: user?.targetYear || '',
        country: user?.country || 'India',
        state: user?.state || '',
        city: user?.city || '',
        pincode: user?.pincode || '',
        boardName: user?.boardName || '',
        boardMarks: user?.boardMarks || '',
        jeeScore: user?.jeeScore || '',
        neetScore: user?.neetScore || '',
        aeeeScore: user?.aeeeScore || ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Validation for numeric fields
        if (['boardMarks', 'jeeScore', 'neetScore', 'aeeeScore', 'pincode'].includes(name)) {
            // Allow empty value or numbers only
            if (value !== '' && !/^\d+(\.\d+)?$/.test(value)) {
                return;
            }
            // Max value checks
            if (name === 'boardMarks' && parseFloat(value) > 100) return;
            if (name === 'jeeScore' && parseFloat(value) > 300) return;
            if (name === 'neetScore' && parseFloat(value) > 720) return;
        }

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(formData);
        setIsEditing(false);
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="max-w-4xl mx-auto animate-fadeIn">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-primary">My Profile</h1>
                    <p className="text-secondary">Manage your personal information and exam goals</p>
                </div>
                {!isEditing && (
                    <button onClick={() => setIsEditing(true)} className="btn btn-secondary">
                        Edit Profile
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Sidebar */}
                <div className="md:col-span-1">
                    <div className="card flex flex-col items-center text-center p-6">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg shadow-indigo-200">
                            {user?.avatar || 'U'}
                        </div>
                        <h2 className="text-xl font-bold text-primary">{user?.name}</h2>
                        <p className="text-secondary mb-4">{user?.email}</p>

                        <div className="w-full flex flex-col gap-2">
                            <div className="bg-indigo-50 text-indigo-700 py-2 px-4 rounded-lg font-medium text-sm">
                                Targets: {formData.targetExams?.map(id => id.toUpperCase()).join(', ') || 'None'} {user?.targetYear}
                            </div>
                            <div className="bg-emerald-50 text-emerald-700 py-2 px-4 rounded-lg font-medium text-sm">
                                Class {user?.class === 'dropper' ? 'Dropper' : user?.class}
                            </div>
                            <div className={`py-2 px-4 rounded-lg font-medium text-sm ${user?.subscriptionStatus === 'pro'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-slate-100 text-slate-600'
                                }`}>
                                {user?.subscriptionStatus === 'pro' ? '🏆 Pro Member' : 'Free Plan'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Profile Form */}
                <div className="md:col-span-2">
                    {message && (
                        <div className="bg-emerald-100 text-emerald-700 p-3 rounded-lg mb-4 text-sm font-medium animate-fadeIn">
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="card">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="input-group">
                                <label className="input-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="input"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Email</label>
                                <input
                                    type="email"
                                    className="input bg-slate-50 text-slate-500 cursor-not-allowed"
                                    value={user?.email || ''}
                                    disabled
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Date of Birth</label>
                                <input
                                    type="date"
                                    name="dob"
                                    className="input"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Class</label>
                                <select
                                    name="class"
                                    className="input select"
                                    value={formData.class}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                >
                                    <option value="11">Class 11</option>
                                    <option value="12">Class 12</option>
                                    <option value="dropper">Dropper</option>
                                </select>
                            </div>

                            <div className="input-group md:col-span-2">
                                <label className="input-label mb-2 block">Target Exams</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {examTypes.map((exam) => {
                                        const isSelected = formData.targetExams?.includes(exam.id);
                                        return (
                                            <label
                                                key={exam.id}
                                                className={`
                                                    flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all text-sm
                                                    ${isSelected
                                                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-medium'
                                                        : 'border-slate-200 hover:border-slate-300 text-slate-600'}
                                                    ${!isEditing ? 'cursor-not-allowed opacity-80' : ''}
                                                `}
                                            >
                                                <input
                                                    type="checkbox"
                                                    disabled={!isEditing}
                                                    checked={isSelected || false}
                                                    onChange={(e) => {
                                                        const clickedId = exam.id;
                                                        let newExams = [...(formData.targetExams || [])];
                                                        if (newExams.includes(clickedId)) {
                                                            newExams = newExams.filter(id => id !== clickedId);
                                                        } else {
                                                            newExams.push(clickedId);
                                                        }
                                                        setFormData({ ...formData, targetExams: newExams });
                                                    }}
                                                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                                                />
                                                <span>{exam.name}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Target Year</label>
                                <select
                                    name="targetYear"
                                    className="input select"
                                    value={formData.targetYear}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                >
                                    <option value="2025">2025</option>
                                    <option value="2026">2026</option>
                                    <option value="2027">2027</option>
                                    <option value="2028">2028</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Gender</label>
                                <select
                                    name="gender"
                                    className="input select"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Country</label>
                                <input
                                    type="text"
                                    name="country"
                                    className="input"
                                    value={formData.country}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">State</label>
                                <select
                                    name="state"
                                    className="input select"
                                    value={formData.state}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                >
                                    <option value="">Select State</option>
                                    {indianStates.map(state => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group">
                                <label className="input-label">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    className="input"
                                    value={formData.city}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Pincode</label>
                                <input
                                    type="text"
                                    name="pincode"
                                    className="input"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    maxLength={6}
                                />
                            </div>

                            <div className="md:col-span-2 border-t pt-4 mt-2">
                                <h3 className="font-semibold text-primary mb-4">Academic Details</h3>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Board Name</label>
                                <select
                                    name="boardName"
                                    className="input select"
                                    value={formData.boardName}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                >
                                    <option value="">Select Board</option>
                                    <option value="cbse">CBSE</option>
                                    <option value="icse">ICSE</option>
                                    <option value="state_board">State Board</option>
                                    <option value="ib">IB</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Board Marks (%)</label>
                                <input
                                    type="number"
                                    name="boardMarks"
                                    className="input"
                                    value={formData.boardMarks}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    min="0"
                                    max="100"
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">JEE Score</label>
                                <input
                                    type="number"
                                    name="jeeScore"
                                    className="input"
                                    value={formData.jeeScore}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    min="0"
                                    max="300"
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">NEET Score</label>
                                <input
                                    type="number"
                                    name="neetScore"
                                    className="input"
                                    value={formData.neetScore}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    min="0"
                                    max="720"
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">AEEE Score</label>
                                <input
                                    type="number"
                                    name="aeeeScore"
                                    className="input"
                                    value={formData.aeeeScore}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    min="0"
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <div className="flex gap-4 justify-end border-t pt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="btn btn-ghost"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    <Save size={18} /> Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
