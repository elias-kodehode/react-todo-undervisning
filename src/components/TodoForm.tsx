import { useState, type SubmitEvent } from "react";

type TodoFormProps = {
    onAddTodoCallback: (value: string) => void;
}

export default function TodoForm({onAddTodoCallback: onAddTodoCallback}: TodoFormProps) {
    const [text, setText] = useState<string>("");

    const onSubmit = (e: SubmitEvent)=>{
        e.preventDefault();
        onAddTodoCallback(text);
        setText("");
    };

    return (
        <form action="" onSubmit={onSubmit}>
            <input 
                value={text} 
                type="text"
                onChange={(e) => setText(e.target.value)}
            />

            <button>Add</button>
        </form>
    );
}