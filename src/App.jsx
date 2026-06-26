import { useState,useEffect } from 'react';
import Taskform from './Components/TaskForm';
import Tasklist from './Components/Tasklist'
import Progresstracker from './Components/ProgressTracker'
import './Style.css'


const today = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task)=>{
    setTasks([...tasks, task])
  }

  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index ))
  }

  const clearTasks = () => {
    setTasks([]);
  }

  return (
    <div>

       <div className="date">
      {today}
        </div>


        <h1>TaskBuddy</h1>
        <p><i>Your friendly Task Manager</i></p>
      <Taskform addTask = {addTask}/>
      <Tasklist tasks = {tasks}
       updateTask = {updateTask} 
       deleteTask = {deleteTask}/>
      <Progresstracker tasks = {tasks}/>

      {tasks.length>0 &&
       (<button onClick={clearTasks}
       className = 'clear-btn'>
        Clear All Tasks</button>)}
      
    </div>
  )
}