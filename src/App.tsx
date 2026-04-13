import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import UpdateTasks from './components/UpdateTasks';
import AddTasks from './components/AddTasks';
import Header from './components/Header';

interface Task {
  id: number;
  content: string;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    // if saved tasks is null or undefined the json converts it again into js object or array
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <Router>
      <div>
        <Header/>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/addTasks"
            element={<AddTasks  setTasks={setTasks}/>}
          />
          <Route
            path="/updateTasks"
            element={
              <UpdateTasks tasks={tasks} setTasks={setTasks}/>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
