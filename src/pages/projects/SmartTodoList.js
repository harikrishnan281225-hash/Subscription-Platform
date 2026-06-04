import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const SmartTodoList = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const addTask = (e) => {
        e.preventDefault();
        if (input.trim()) {
            setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
            setInput('');
        }
    };

    return (
        <div className="project-page-container">
            <div className="glass-card todo-card">
                <h2 className="gradient-text">Smart To-Do List</h2>
                <form onSubmit={addTask} className="todo-input-group">
                    <input 
                        type="text" 
                        placeholder="Add a new task..." 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button type="submit" className="add-btn">+</button>
                </form>

                <div className="todo-list-container">
                    {tasks.length === 0 ? (
                        <p className="empty-msg">No tasks yet. Start being productive!</p>
                    ) : (
                        tasks.map(task => (
                            <div key={task.id} className="todo-item">
                                <span>{task.text}</span>
                            </div>
                        ))
                    )}
                </div>

                <button className="back-btn" onClick={() => navigate('/dashboard?tab=lab')}>
                    Return to Lab
                </button>
            </div>
        </div>
    );
};

export default SmartTodoList;