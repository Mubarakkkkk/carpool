import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export const Staff = () => {

    const placeHolder = [
    {
      department: [
        { value: 'COM'},
        { value: 'SWD'},
        { value: 'CYS'},
        { value: 'AIT'},
        { value: 'NCC'},
        { value: 'ME'},
        { value: 'Computer Engineering'},
        { value: 'CE'},
        { value: 'URP'},
        { value: 'Building Tech'},
        { value: 'Architecture'},
        { value: 'QS'},
        { value: 'Estate Management'},
        
      ],
     
    }
  ];

 
  const newStaffDetails = JSON.parse(localStorage.getItem('staff')) ?? [];
  const [staffDetails, setStaffDetails] = useState(
    {
      surname: '',
      firstname: '',
      staff_id: '',
      dpt: '',
      reg_date: '',
      address: '',
    }
  )

  const handleStaffChange = (e) => {
    setStaffDetails({ ...staffDetails, [e.target.name]: e.target.value });
  };

  const handleStaffDetails = (evt) => {
    evt.preventDefault();

    if(
      !staffDetails.surname ||
      !staffDetails.firstname ||
      !staffDetails.staff_id ||
      !staffDetails.dpt ||
      !staffDetails.reg_date ||
      !staffDetails.address 
    ) {
      alert('All fields must be filled');
      return;
    }

    const saveStaffDetails = {
      staff_surname: staffDetails.surname,
      staff_firstname: staffDetails.firstname,
      staff_id: staffDetails.staff_id,
      staff_dpt: staffDetails.dpt,
      staff_reg_date: staffDetails.reg_date,
      staff_address: staffDetails.address,
    }

    // add new exam to the array
    newStaffDetails.push(saveStaffDetails);
    // 
    localStorage.setItem('staff', JSON.stringify(newStaffDetails)) ?? [];
    alert('Staff details saved');
    //return;

    setStaffDetails({
      surname: '',
      firstname: '',
      staff_id: '',
      dpt: '',
      reg_date: '',
      address: '',
    })
  }

  //localStorage.removeItem('staff');

  return (
    <div className = "driver">
      <form className = "driver__form" onSubmit={handleStaffDetails}>
        <header className = "driver__header">
          <h2 className = "driver__h2 center-text txt-lg">Staff Registration Form</h2>
        </header>
        <div className = "driver__details">
          <label htmlFor="surname" className = "driver__label">SurName</label>
          <input type="text" name="surname" id="surname" className = "driver__input"  onChange = {handleStaffChange} value = {staffDetails.surname} />
        </div>
        <div className = "driver__details">
          <label htmlFor="firstname" className = "driver__label">FirstName</label>
          <input type="text" name="firstname" id="firstname" className = "driver__input"  onChange = {handleStaffChange} value = {staffDetails.firstname} />
        </div>
        <div className = "driver__details">
          <label htmlFor="staff_id" className = "driver__label">Staff ID No</label>
          <input type="text" name="staff_id" id="staff_id" className = "driver__input" onChange = {handleStaffChange} value = {staffDetails.staff_id} />
        </div>
        <div className = "driver__details">
          <label htmlFor="dpt" className = "driver__label">Department</label>
          <select name="dpt" id="dpt" className = "driver__input" onChange = {handleStaffChange} value = {staffDetails.dpt}>
            <option>Select Dpt</option>
            {
            placeHolder[0].department.map( (item) => (
                <option value = {item.value} key = {item.value}>{item.value}</option>
            ) )
            }
          </select>
        </div>
        <div className = "driver__details">
          <label htmlFor="regdate" className = "driver__label">Registration Date</label>
          <input type="date" name="reg_date" id="regdate" className = "driver__input" onChange = {handleStaffChange} value = {staffDetails.reg_date} />
        </div>
        <div className = "driver__details">
          <label htmlFor="address" className = "driver__label">Address</label>
          <input type="text" name="address" id="address" className = "driver__input" onChange = {handleStaffChange} value = {staffDetails.address} />
        </div>
        <div className = "driver__details center-text">
          <button type = "submit" className = "driver__submit-btn">Sign Up</button>
          <button type = "button" className = "driver__back-btn"><Link to = "/" className = "driver__link">Back To Login</Link></button>
        </div>
      </form>
    </div>
  )
}
