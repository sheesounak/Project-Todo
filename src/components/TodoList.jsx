import React, { useState } from 'react'

const TodoList = () => {

    const [value, setValue] = useState("")
    const [todo, setTodo] = useState([])

    function addTask() {
        if (value.trim()) {
            setTodo([...todo, { id: Date.now(), task: value, completed: false }])
            setValue("")
        }


    }
    return (
        <div>
            <h1>Todo app</h1>
            <input type="text" value={value} placeholder="Enter your task" onChange={(e) => setValue(e.target.value)} />
            <button onClick={addTask}>Add</button>
            <ul>
                {todo.map((i) => <li key={i.id}>{i.task}
                    <button>Delete</button>
                </li>)}
            </ul>
        </div>
    )
}

export default TodoList