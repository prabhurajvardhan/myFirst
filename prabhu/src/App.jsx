import { useState } from "react"
import "./App.css"
function App() {
  const [count,setcount]=useState(0)
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")
  const [formdata,setformdata]=useState(
    {
      email:"",
      password :""
    }
  )
  const handelclick = (name) => {
    alert("hello " + name)
  }
  
  const handelincrement=(count)=>{
    setcount((prevcount)=>prevcount+1)
    console.log(count)
  }
  const handelemail=(event)=>{
    setemail(event.target.value)
  }
  const handelpassword=()=>{
    setpassword(event.target.value)
  }
  const handelchange = (event) => {
    //console.log(event.target.name)
    //console.log(event.target.value)
    setformdata(
      {
      ...formdata,
      [event.target.name]:event.target.value
   }
    )
  }
  const handelSubmit=(event)=>{
    event.preventDefault();
    alert(`Email:${formdata.email},passsword: ${formdata.password} \n You are sucessfully logged in`)
  }
  return (
    <div className="Main">
      <div>
        <form onSubmit={handelSubmit}>
          <input type="text" name="email" placeholder="Enter your email" onChange={handelchange} /> 
          <input type="text" name="password" placeholder="Enter your password" onChange={handelchange}/>
          <button>login</button>
         </form>
      </div>


    </div>
  )
}

export default App