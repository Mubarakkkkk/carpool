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
   
    // const handleSubmit = (evt) => {
    //     evt.preventDefault();
        
    //     //const selectedDriver = driverData.filter(item => item.service_type === username && item.plateno === password);
    //     //console.log(driverData)
    
    //     const driverData = JSON.parse(localStorage.getItem('driver')) ?? [];
    //     setSavedDriverDetails(driverData);
    //     const selectedDriver = savedDriverDetails.find( (dri) => dri.driver_service_type === username && dri.driver_plateno === password )
    //     if(selectedDriver) {
    //         navigateTo("home");
    //     }


    //     const studentData = JSON.parse(localStorage.getItem('student_details')) ?? [];
    //     setSavedStudentDetails(studentData);
    //     const selectedStudent = savedStudentDetails.find( (stu) => stu.firstname === username && stu.matric_no === password )
    //     if(selectedStudent) {
    //         navigateTo("home");
    //     }

    //     else {
    //         alert('Incorrect Login Details');
    //         return;
    //     }

    // }

    const handleSubmit = (evt) => {
        evt.preventDefault();

        const driverData = JSON.parse(localStorage.getItem('driver')) ?? [];
        const selectedDriver = driverData.find(
            (dri) =>
            dri.driver_firstname === username &&
            dri.driver_phone === password
        );

        if (selectedDriver) {
            alert('Login Successfully')
            navigateTo("driver-home");
            return;
        }

        const studentData = JSON.parse(localStorage.getItem('student_details')) ?? [];
        const selectedStudent = studentData.find(
            (stu) =>
            stu.firstname === username &&
            stu.matric_no === password
        );

        if (selectedStudent) {
            alert('Login Successfully')
            navigateTo("home");
            return;
        }

        const staffData = JSON.parse(localStorage.getItem('staff')) ?? [];
        const selectedStaff = staffData.find(
            (staf) =>
            staf.staff_firstname === username &&
            staf.staff_id === password
        );

        if (selectedStaff) {
            alert('Login Successfully')
            navigateTo("home");
            return;
        }

        alert("Incorrect Login Details");
    };

  return (
    <div className = "login">
        <div className = "desc">
            <header className = "desc__header">
                <h2 className = "desc__header-1">DESIGN AND IMPLEMENTATION OF</h2>
                <h3 className = "desc__header-2">A WEB BASED SMART CAMPUS CARPOOL AND SHUTTLE BOOKING SYSTEM</h3>
                <h4 className = "desc__header-3">DESIGN BY</h4>
                <h4 className = "desc__header-4">ADELEKE SODIQ ADEKUNLE</h4>
                <h4 className = "desc__header-4">SWD/HND/F23/0031</h4>
                <h4 className = "desc__header-3">SUPERVISED BY</h4>
                <h4 className = "desc__header-4">MRS TOYE N.T</h4>
            </header>
        </div>
        <form className = "form" onSubmit={handleSubmit}>
            <header className = "form__header">
                <h2 className = "form__h1 center-text txt-lg">LOGIN</h2>
            </header>
            <div className = "form__details">
                <label htmlFor="username" className = "form__label">Driver/Student Firstname</label>
                <input type="text" id = "username" className = "form__input" value = { username } onChange = { handleUserName } placeholder="enter your title as driver or student firstname" required/>
            </div>
            <div className = "form__details">
                <label htmlFor="password" className = "form__label">Phone No/Matric no</label>
                <input type="password" id = "password" className = "form__input" value = { password } onChange = { handlePassword } placeholder="enter your plate no or matric no" required />
            </div>
            <div className = "form__details center-text">
                <button type = "submit" className = "form__submit-btn">Login</button>
            </div>
            <div className = "form__details center-text">
                <span className = "form__create-acc">Don't have an account?<Link to = "/driver" className = "form__link">Register as Driver</Link></span>
                <span className = "form__create-acc">Don't have an account?<Link to = "/student" className = "form__link">Register as Student</Link></span>
                <span className = "form__create-acc">Don't have an account?<Link to = "/staff" className = "form__link">Register as Staff</Link></span>
            </div>
        </form>
    </div>
  )
}
