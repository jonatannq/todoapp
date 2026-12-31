import { useState } from "react"

const TodoApp = () => {

    const [task, setTask] = useState("")
    const [tasks, setTasks] = useState<string[]>([])

    const handleAdd = () => {
        setTasks([...tasks, task])
        setTask("")
    }

    const handleDelete = () => {
        console.log("eliminar tarea")
    }

    const handleEdit = () => {
        console.log("editar tarea")
    }

    const handleOptions = () => {
        console.log("opciones")
    }


    return (
        <main>
            <h1>Bandeja</h1>
            <input
                value={task}
                type="text"
                placeholder="Añade tu tarea"
                onChange={(e) => setTask(e.target.value)}
            />
            <button onClick={handleAdd}>
                Añadir Tarea
            </button>
            {tasks.map((task, index) => (
                <div>
                    <p>Tarea</p>
                    <button onClick={handleDelete}>
                        Eliminar
                    </button>
                    <button onClick={handleEdit}>
                        Editar
                    </button>
                    <button onClick={handleOptions}>
                        Opciones
                    </button>
                </div>
            ))}

        </main>
    )
}

export default TodoApp