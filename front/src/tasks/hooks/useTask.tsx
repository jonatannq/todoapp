import { useState, type ChangeEvent } from "react"
import type { Task } from "../interfaces/task.interface"
import { v4 as uuid } from 'uuid'

const useTask = () => {
    const [task, setTask] = useState("")
    const [tasks, setTasks] = useState<Task[]>([])

    //para editar
    const [id, setId] = useState("")
    const [newTask, setNewTask] = useState("")

    const handleAdd = () => {
        if (!task.trim()) return

        setTasks(prev => [...prev, {
            id: uuid(),
            title: task,
        }])

        setTask("")
    }

    const handleDelete = (id: string) => {
        setTasks(prev => prev.filter(task => task.id !== id))
    }

    const handleEdit = (task: Task) => {
        setId(task.id)
        setNewTask(task.title)
    }

    const handleOnChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        if (id) setNewTask(e.target.value)
        else setTask(e.target.value)
    }

    const handleOptions = () => {
        console.log("open options")
    }

    const handleSave = () => {
        if (!newTask.trim()) { return }

        setTasks(prev => prev.map(
            task => task.id === id ?
                { ...task, title: newTask.trim() }
                :
                task
        ))

        setId("")
    }

    return {
        //properties
        task,
        tasks,
        newTask,
        id,

        //methods 
        handleAdd,
        handleDelete,
        handleEdit,
        handleSave,
        handleOnChange,
    }

}

export default useTask
