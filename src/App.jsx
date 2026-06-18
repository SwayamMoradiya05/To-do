import React, { useState } from 'react';
import './App.css';

function App() {
 
  const [todos, setTodos] = useState([]);
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [startedTasks, setStartedTasks] = useState(new Set());
  const [nextId, setNextId] = useState(1);


  const handleTaskNameChange = (e) => {
    setTaskName(e.target.value);
  };

  const handleTaskDescriptionChange = (e) => {
    setTaskDescription(e.target.value);
  };

const addTask = (e) => {
    e.preventDefault(); 
    if (taskName.trim() === '') return;

    const newTodo = {
      id: nextId, 
      name: taskName,
      description: taskDescription,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setNextId(nextId + 1);
    setTaskName('');
    setTaskDescription('');
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditName(task.name);
    setEditDescription(task.description);
  };

  const saveEdit = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, name: editName, description: editDescription } : todo
    ));
    setEditingId(null);
    setEditName('');
    setEditDescription('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditDescription('');
  };

  const startTask = (id) => {
    const newStartedTasks = new Set(startedTasks);
    if (newStartedTasks.has(id)) {
      newStartedTasks.delete(id);
    } else {
      newStartedTasks.add(id);
    }
    setStartedTasks(newStartedTasks);
  };

  const deleteTask = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>My To-Do List</h1>
      
      <form onSubmit={addTask} className="input-group">
        <div className="form-group">
          <label htmlFor="taskName">Task Name:</label>
          <input
            id="taskName"
            type="text"
            placeholder="Enter task name"
            value={taskName}
            onChange={handleTaskNameChange}
          />
        </div>
      
 <div className="form-group">
          <label htmlFor="taskDescription">Task Description:</label>
          <textarea
            id="taskDescription"
            placeholder="Enter task description"
            value={taskDescription}
            onChange={handleTaskDescriptionChange}
            rows="4"
          />
        </div>
        
        <button type="submit" className="submit-btn">Submit</button>
      </form>

      {todos.length > 0 && (
        <div className="table-container">
          <h2>Tasks List</h2>
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Task Name</th>
                <th>Task Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((todo) => (
                <tr key={todo.id} className={startedTasks.has(todo.id) ? 'started' : ''}>
                  <td className="task-id-cell">{todo.id}</td>
                  <td className="task-name-cell">
                    {editingId === todo.id ? (
                      <input 
                        type="text" 
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="edit-input"
                      />
                    ) : (
                      todo.name
                    )}
                  </td>
                  <td className="task-desc-cell">
                    {editingId === todo.id ? (
                      <textarea 
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="edit-textarea"
                        rows="2"
                      />
                    ) : (
                      todo.description
                    )}
                  </td>
                  <td className="actions-cell">
                    {editingId === todo.id ? (
                      <>
                        <button 
                          onClick={() => saveEdit(todo.id)} 
                          className="save-btn"
                        >
                          Save
                        </button>
                        <button 
                          onClick={cancelEdit} 
                          className="cancel-btn"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => startEdit(todo)} 
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        {todo.id === 1 && (
                          <button 
                            onClick={() => startTask(todo.id)} 
                            className={`start-btn ${startedTasks.has(todo.id) ? 'active' : ''}`}
                          >
                            {startedTasks.has(todo.id) ? 'Started' : 'Start'}
                          </button>
                        )}
                        {todo.id === 2 && (
                          <button 
                            onClick={() => startTask(todo.id)} 
                            className={`pause-btn ${startedTasks.has(todo.id) ? 'active' : ''}`}
                          >
                            {startedTasks.has(todo.id) ? 'Paused' : 'Pause'}
                          </button>
                        )}
                        {todo.id === 3 && (
                          <button 
                            onClick={() => startTask(todo.id)} 
                            className={`stop-btn ${startedTasks.has(todo.id) ? 'active' : ''}`}
                          >
                            {startedTasks.has(todo.id) ? 'Stopped' : 'Stop'}
                          </button>
                        )}
                        {todo.id > 3 && (
                          <button 
                            onClick={() => startTask(todo.id)} 
                            className={`start-btn ${startedTasks.has(todo.id) ? 'active' : ''}`}
                          >
                            {startedTasks.has(todo.id) ? 'Started' : 'Start'}
                          </button>
                        )}
                        <button 
                          onClick={() => deleteTask(todo.id)} 
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
              </table>
        </div>
      )}
      
      {todos.length === 0 && <p className="empty-msg">No tasks yet. Add one!</p>}
    </div>
  );
}

export default App;







