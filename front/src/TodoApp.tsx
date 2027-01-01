import FormTask from "./tasks/components/FormTask"
import useTask from "./tasks/hooks/useTask"
import { ArrowUp, Check, Edit2, MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react'

const TodoApp = () => {

    const {
        task, tasks, newTask, id,
        handleAdd,
        handleDelete,
        handleEdit,
        handleSave,
        handleOnChange,
    } = useTask()

    return (
        <main>
            <h1>Bandeja</h1>

            <FormTask
                task={task}
                onChange={handleOnChange}
                save={handleSave}
                placeholder={'Añade tu tarea'}
                icon={Check}
            />

            {tasks.map((task) => (
                id !== task.id ?
                    <div key={task.id} style={{ display: 'flex', alignItems: 'center' }}>
                        <span>
                            <Check size={14} />
                        </span>
                        <p>{task.title}</p>
                        <button onClick={() => handleDelete(task.id)}>
                            <Trash2 />
                        </button>
                        <button onClick={() => handleEdit(task)}>
                            <Edit2 />
                        </button>
                        <button>
                            <MoreHorizontal />
                        </button>
                    </div>
                    :
                    <FormTask
                        key={task.id}
                        task={newTask}
                        onChange={handleOnChange}
                        save={handleSave}
                        icon={ArrowUp}
                    />
            )
            )}


            <button onClick={handleAdd}>
                <span>
                    <PlusCircle />
                </span>
                Añadir Tarea
            </button>

        </main>
    )
}

export default TodoApp