// import bootstrap css and js files
import { useState, useEffect } from "react";
import './App.css'
import Navbar from "./components/Navbar"
// import the requires hooks
import {fetchEmployees} from './api'
// import the components to list employees
import EmployeeTable from './components/EmployeeTable'

function App() {
  //create useState hooks for settinf emplyee list and loading event and error event
  const [data, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

//create an async loader to call fetchEmployees api helper and handle its state
//using the useEffect hook, call an async f to load employees
  useEffect(()=>{
    loadEmployees();
  },[]);
//create the loadEmployees() async fn
const loadEmployees = async()=>{
  try {
    setLoading(true);//inintal loading stae to true
    setError(null);//initial error state to null 
    //call the fetchEmployees() fn asynchronously
    const data = await fetchEmployees();
    //save the data to employees list using setEmployees
    setEmployees(Array.isArray(data) ? data : [])//if  valid array. save it or dave a blank list []
  }catch(err){
    //if any error, set the error value using using setError()
    setError("Failed to load employees")
  }finally{
    setLoading(false);
  }
  }

  return (
    <>
    <Navbar/>
      <div className="container my-5">
        <h1>Employees</h1>
        <EmployeeTable data={data} onEdit={()=>{}} onDelete={()=>{}}/>
      </div>
    </>
  )

}
  export default App
