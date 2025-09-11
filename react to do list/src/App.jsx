import { use, useState } from "react"
import "./styles.css"

export default function App() {
  const [newItem, setNewItem] = useState("wowweee")
  
  return (

  <>
    <form className = "new_item_form">
   
    <div className="formRow">
      
      <label htmlFor="item">New Item</label>
      <input value={newItem} type="text" id="item" />
      </div>
      <button className="btn">Add</button>
    </form>
     <h1>To Do List</h1>
      <ul className="list">
        <li className="listItem">
          <label>
            <input type="checkbox" />
            Item 1
          </label>
          <button className="btn btn-danger">Delete</button>
         </li>

        <li className="listItem">
          <label>
            <input type="checkbox" />
            Item 2
          </label>
          <button className="btn btn-danger">Delete</button>
         </li>

          </ul>
  </>  
  )

}z