import { use, useState } from "react"
import "./styles.css"

export default function App() {
  const [newItem, setNewItem] = useState("")
  const [todos, setTodos] = useState([])

function hangleSubmit(e) {
  e.preventDefault()
  
  setTodos((currentTodos) =>{
    return  [
      ...todos,
      {id: crypto.randomUUID(), title: newItem, completed: 
      false},
    ]
  })
    



}
console.log(todos)

  return (

  <>
    <form onSubmit={handleSubmit} className = "new_item_form">
      <div className="formRow">    
      <label htmlFor="item">New Item</label>
      <input 
        value={newItem}
        onChange={e => setNewItem(e.target.value)} 
        type="text" 
        id="item" 
        />
      </div>
      <button className="btn">Add</button>
    </form>
     <h1 className="header">Todo List</h1>
      <ul className="list">
        {todos.map(todo => {
          return (<li>
          <label>
            <input type="checkbox" chewcked={todo.
            completed} />
           {todo.title}
          </label>
          <button className="btn btn-danger">Delete</button>
         </li>
        )
        })}
    </ul>
  </>  
  )
}