import React from 'react';

const GuestProfile = () => (
    <div className="text-center">
        <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=guest`} alt="Avatar" className="w-24 h-24 rounded-full bg-gray-700 mx-auto mb-4" />
        <h1 className="text-3xl font-bold">Guest User</h1>
        <p className="text-gray-400 mt-2">Sign up to save your progress and access all features.</p>
        <button className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-full">
            Sign Up
        </button>
    </div>
);

const UserProfile = () => (
    <div>
        <div className="flex items-center gap-6 mb-8">
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=user`} alt="Avatar" className="w-24 h-24 rounded-full bg-gray-700" />
            <div>
                <h1 className="text-3xl font-bold">User Name</h1>
                <p className="text-gray-400">user@example.com</p>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-800 p-4 rounded-lg text-center"><div className="text-2xl font-bold">0</div><div className="text-gray-400">Problems Solved</div></div>
            <div className="bg-gray-800 p-4 rounded-lg text-center"><div className="text-2xl font-bold">0</div><div className="text-gray-400">Paths Started</div></div>
            <div className="bg-gray-800 p-4 rounded-lg text-center"><div className="text-2xl font-bold">0</div><div className="text-gray-400">Submissions</div></div>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Coding Activity</h2>
            <p className="text-gray-400">Activity heatmap coming soon!</p>
        </div>
    </div>
);

const ProfilePage = () => {
    const token = localStorage.getItem('token');
    const isGuest = token === 'guest-token';

    return (
        <div className="bg-gray-900 text-white p-8 rounded-lg">
            {isGuest ? <GuestProfile /> : <UserProfile />}
        </div>
    );
};

export default ProfilePage;