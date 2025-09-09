import { useState } from "react";

function ControlledForm(){
    const[username,setUsername]=useState(' ');

    const handleSubmit=()=>{
        event.preventDefault();
        alert(username);
        document.writeln(`Welcome User:${username}`)
    }

    return(
        <>
        <form onSubmit={handleSubmit}>
            Username: <input type="text" value={username}onChange={(e)=>setUsername(e.target.value)}/>
            <button type="submit">Submit</button>
        </form>
        </>
    );
}
export default ControlledForm;