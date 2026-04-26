import { use, useState } from 'react'
import './App.css'

function App() {
  const [toDos, setToDos] = useState([])  // a LIST to store all todos
  const [toDo, setToDo] = useState('');  // what you're TYPING right now

  const addToDo = () => {
    if (toDo.trim() === '') 
      return; // don't add empty tasks!

    setToDos([
      ...toDos, // keep all OLD tasks
      {text: toDo, completed: false} // add the NEW task
    ])

    setToDo(''); // clear the input field after adding
  }

  const toggleComplete = (index) => {
    const newToDos = toDos.map((t, i) => {
      if (i === index) {
        return{...t, completed: !t.completed}; // flip true/false
      }
      return t; // others stay the same
    });
    setToDos(newToDos);
  }

  const deleteToDo = (index) => {
    const newToDos = toDos.filter((t, i) => i !== index); // keep all except the one at index
    setToDos(newToDos);
  }

  return (
    <>
      <div className="app">
        <div className="mainHeading">
          <h1>ToDo List</h1>
        </div>
        <div className="subHeading">
          <br />
          <h2>Win the day, one task at a time. 🌝 ☕ </h2>
        </div>
        <div className="input">
          <input type="text" placeholder="🖊️ Add item..." 
            value={toDo} 
            onChange={(e)=>setToDo(e.target.value)}
            onKeyDown={(e)=> e.key === 'Enter' && addToDo()}
          />
          <i className="fas fa-plus" onClick={addToDo}></i>
        </div>
        <div className="todos">
          <h3>To Do</h3>
          {toDos.map((t,i)=> !t.completed && (
            <div className="todo" key={i}>
            <div className="left">
              <input type="checkbox" name="" id="" onChange={() => toggleComplete(i)}/>
              <p>{t.text}</p>
            </div>
            <div className="right">
              <i className="fas fa-times" onClick={() => deleteToDo(i)}></i>
            </div>
          </div>
          ))}

          
      
          <h3>Completed</h3>

          {toDos.map((t,i)=> t.completed && (
            <div className="todo" key={i}>
            <div className="left">
              <input type="checkbox" name="" id="" checked = {true} onChange={() => toggleComplete(i)}/>
              <p>{t.text}</p>
            </div>
            <div className="right">
              <i className="fas fa-times" onClick={() => deleteToDo(i)}></i>
            </div>
          </div>
          ))}
          
          
        </div>
        <footer>
          <p>&copy; {new Date().getFullYear()} Todo List. All rights reserved.</p>
          <p className='credits'>Developed with ❤️ by <span>Sankarxn</span></p>
        </footer>
      </div>
    </>
  )
}

export default App
