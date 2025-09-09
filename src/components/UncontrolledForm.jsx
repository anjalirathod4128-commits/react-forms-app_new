function UncontrolledForm(){

    const handleSubmit=(e)=>
     {
        e.preventDefault();
        alert(e.target.elements.email.value+" "+ e.target.elements.uname.value+" "+ e.target.elements.pass.value);
        document.writeln(`Welcome User :${e.target.elements.email.value}`)
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            Email:<input type="email" name="email"/>
            Username:<input type="text" name="uname"/>
            Password:<input type="password" name="pass"/>
            <button type="submit">Submit</button>
            </form>
        </>
    )
    }

export default UncontrolledForm;