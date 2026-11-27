 import { useState } from 'react';
import './App.css'
 function App(){
  const [task,setTask]=useState('');
  const [tasks,setTasks]=useState([]);
  const [msg,setMsg]=useState('');
  const [editText,setEditText]=useState('');
  const [editId,setEditId]=useState(null)
  const total=tasks.length;
  const completed=tasks.filter(task=>task.checked).length;
  const pending=total-completed;
  function handleSubmit(e){
    e.preventDefault();
    if (task.trim()!==''){
      setTasks(prevtask=>[...prevtask,{id:crypto.randomUUID(), name:task,checked:false}])
      setTask('');
      setMsg('');
       
    }
    else{
      setMsg('Invalid task')
    }
   
  }
  function taskDelete(deleteId){
    setTasks(prevtasks=>prevtasks.filter(task=>task.id !==deleteId))

  }
  function handleCheck(id){
    setTasks(prevtasks=>
      prevtasks.map(task=>
        task.id===id?{...task,checked:!task.checked}:task
      )
    );
  }
  function handleEdit(task){
    setEditId(task.id);
    setEditText(task.name)
  }
  function handleSave(){
    if(editText.trim()===''){
      return;
    }
    setTasks(prevtasks=>prevtasks.map(
      task=>task.id===editId?{...task,name:editText.trim()}:task
    )
  );
  setEditId(null);
  setEditText('');
  }
  function handleCancel(){
    setEditId(null);
    setEditText('');
  }

  return(
    <>
    <h1>My Todo List</h1>
    <div className="list">
      <p>{msg}</p>
      <form onSubmit={handleSubmit}>
          <label htmlFor="task">Task:</label>
          <input type="text" name='task' id='task' placeholder='Enter task' value={task} onChange={(e)=>setTask(e.target.value)} />
          <button id='btn' type='submit'>Add Task</button>
      </form>
    </div>
    <section className="tasklist">
      <h3>Tasks</h3>
      {/* <p>{task}</p> */}
      <ul>

      {tasks.map((tsk) => (
  <li key={tsk.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

    <input
      type="checkbox"
      checked={tsk.checked}
      onChange={() => handleCheck(tsk.id)}
    />

    {editId === tsk.id ? (
      <>
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />

        <button onClick={handleSave}>Save</button>

        <button onClick={handleCancel}>Cancel</button>
      </>
    ) : (
      <>
        <span
          style={{
            textDecoration: tsk.checked ? 'line-through' : 'none',
            flex: 1
          }}
        >
          {tsk.name}
        </span>

        <button onClick={() => handleEdit(tsk)} disabled={tsk.checked}>Edit</button>

        <button onClick={() => taskDelete(tsk.id)}>Delete</button>
      </>
    )}

  </li>
))}
       {
        tasks.length>0 &&(<button id='btn' onClick={()=>setTasks([])}>Clear All</button>)
       }
      </ul>
       <ul>
        <li>Toatal Tasks:{total}</li>
        <li>Tasks Completed:{completed}</li>
        <li>Tasks Pending:{pending}</li>
       </ul>
    </section>
    </>
  )
 }
 export default App;