import { useState } from "react";

function Login() {

    const [username, setUsername] = useState(' ');
    const [password, setpassword] = useState(' ');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("username:" + username);
        if (username == "Anja" && password == "pass123") {
            <navigate to="/dashboard"/> 
        }
        else{
            <navigate to="/notfound"/>
        }
    }
    return (
        <>
          <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Username:</label>
                    <input 
                    type="text" 
                    if="username" 
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    required/>
                    </div>
                    </form> 
                    </>
    );
}
export default Login;