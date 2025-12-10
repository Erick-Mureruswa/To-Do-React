import React, {useState} from 'react'

function ToDo(){

    const [tasks,setTasks] = useState(["eat", "sleep"]);
    const [newTask,setNewTask] = useState("");

    function handleChange(event){
        setNewTask(event.target.value);
    }

    function handleAdd(){
        if(newTask.trim() !== ""){
            setTasks(t => [...t, newTask]); 
            setNewTask("");
        }
    }
    function handleDel(index){
        const update = tasks.filter((_,i) => i !== index);
        setTasks(update);
    }

    function moveUp(index){
        if(index > 0){
            const update = [...tasks];
            [update[index], update[index - 1]] = 
            [update[index-1], update[index]];
            setTasks(update);
        }

    }
    function moveDown(index){
        if(index < tasks.length-1){
            const update = [...tasks];
            [update[index], update[index + 1]] = 
            [update[index+1], update[index]];
            setTasks(update);
    }
}
    return(
        <div className="container">
            <h1>To-Do List</h1>
            <input type="text" value={newTask} placeholder='enter task' onChange={handleChange}/>
            <button onClick={handleAdd} className='addBtn'>ADD</button>
            
                <ol>
                    {tasks.map((task,index) => 
                        <li key = {index}>
                            <span className="text">{task}</span>
                            <button className='up-btn' onClick={() =>moveUp(index)} >Up</button>
                            <button className='downBtn' onClick={() =>moveDown(index)}>Down</button>
                            <button className='delBtn' onClick={() =>handleDel(index)}>Delete</button>
                        </li>
                    
                    )}

                </ol>
            </div>

        
    );
}
export default ToDo