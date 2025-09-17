import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const Login = () => {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [savedStudentDetails, setSavedStudentDetails] = useState([]);
    const [savedDriverDetails, setSavedDriverDetails] = useState([]);



    const navigateTo = useNavigate();

    const handleUserName = (evt) => {
    setUsername(evt.target.value);
    }

    const handlePassword = (evt) => {
    setPassword(evt.target.value);
    }
   
    const handleSubmit = (evt) => {
        evt.preventDefault();
        
        //const selectedDriver = driverData.filter(item => item.service_type === username && item.plateno === password);
        //console.log(driverData)
    
        const driverData = JSON.parse(localStorage.getItem('driver')) ?? [];
        setSavedDriverDetails(driverData);
        const selectedDriver = savedDriverDetails.find( (dri) => dri.driver_service_type === username && dri.driver_plateno === password )
        if(selectedDriver) {
            navigateTo("home");
        }
       
        // if (username === "admin" && password === '123') {
        //     navigateTo("/admin");
        // }
        // else if (username === "student" && password === '123') {
        //     navigateTo("/student");
        // }

        const studentData = JSON.parse(localStorage.getItem('student_details')) ?? [];
        setSavedStudentDetails(studentData);
        const selectedStudent = savedStudentDetails.find( (stu) => stu.firstname === username && stu.matric_no === password )
        if(selectedStudent) {
            navigateTo("home");
        }

    }

  return (
    <div className = "login">
        <form className = "form" onSubmit={handleSubmit}>
            <header className = "form__header">
                <h2 className = "form__h1 center-text txt-lg">LOGIN</h2>
            </header>
            <div className = "form__details">
                <label htmlFor="username" className = "form__label">Title/Department</label>
                <input type="text" id = "username" className = "form__input" value = { username } onChange = { handleUserName } placeholder="enter your title as driver or student firstname" required/>
            </div>
            <div className = "form__details">
                <label htmlFor="password" className = "form__label">Plate No/Matric no</label>
                <input type="password" id = "password" className = "form__input" value = { password } onChange = { handlePassword } placeholder="enter your plate no or matric no" required />
            </div>
            <div className = "form__details center-text">
                <button type = "submit" className = "form__submit-btn">Login</button>
            </div>
            <div className = "form__details center-text">
                <span className = "form__create-acc">Don't have an account?<Link to = "/driver" className = "form__link">Register as Driver</Link></span>
                <span className = "form__create-acc">Don't have an account?<Link to = "/student" className = "form__link">Register as Student</Link></span>
            </div>
        </form>
    </div>
  )
}
