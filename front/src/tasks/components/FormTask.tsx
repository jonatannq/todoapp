import { X, type LucideIcon } from "lucide-react";
import type { ChangeEvent } from "react";

interface Props {
    task: string;
    placeholder?: string;
    onChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
    save: () => void;
    icon: LucideIcon;
}

const FormTask = ({ task, onChange, save, placeholder, icon: Icon }: Props) => {

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                placeholder={placeholder}
                type="text"
                value={task}
                onChange={onChange}
            />
            <button>
                <X />
            </button>
            <button onClick={save}>
                {Icon && <Icon />}
            </button>
        </form>
    )

}

export default FormTask