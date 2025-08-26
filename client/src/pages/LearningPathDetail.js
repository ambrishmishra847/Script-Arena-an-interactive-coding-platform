import React from 'react';
import { useParams } from 'react-router-dom';

const mockPathDetails = {
    dsa: {
        title: 'Data Structures & Algorithms',
        description: 'This path covers the fundamental concepts of data structures and algorithms, preparing you for technical interviews and advanced computer science topics.',
        courses: [
            { title: 'Introduction to Big O Notation', completed: true },
            { title: 'Arrays and Strings', completed: true },
            { title: 'Hash Maps and Sets', completed: false },
            { title: 'Linked Lists', completed: false },
            { title: 'Trees and Graphs', completed: false },
        ]
    }
};

const LearningPathDetail = () => {
    const { id } = useParams();
    const path = mockPathDetails[id];

    if (!path) return <div>Path not found</div>;

    const completedCount = path.courses.filter(c => c.completed).length;
    const progress = (completedCount / path.courses.length) * 100;

    return (
        <div>
            <div className="bg-gray-800 p-8 rounded-lg mb-8">
                <h1 className="text-4xl font-bold">{path.title}</h1>
                <p className="text-gray-400 mt-2">{path.description}</p>
                <button className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-full">
                    Enroll in this path
                </button>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4">Courses in this path</h2>
                <div className="w-full bg-gray-700 rounded-full h-2.5 mb-6">
                    <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
                <div className="space-y-4">
                    {path.courses.map((course, index) => (
                        <div key={index} className="bg-gray-800 p-4 rounded-lg flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${course.completed ? 'bg-green-500' : 'bg-gray-700 border-2 border-gray-500'}`}>
                                {course.completed && '✔'}
                            </div>
                            <p className="font-bold">{course.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LearningPathDetail;