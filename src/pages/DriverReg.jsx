import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export const DriverReg = () => {

  /// Selection for the service type 
  const serviceType = [
    {value: 'carpool'},
    {value: 'shuttler'}
  ];
  const newDriverDetails = JSON.parse(localStorage.getItem('driver')) ?? [];
  const [driverDetails, setDriverDetails] = useState(
    {
      surname: '',
      firstname: '',
      phone_no: '',
      plateno: '',
      service_type: '',
      reg_date: '',
      address: '',
    }
  )

  const handleDriverChange = (e) => {
    setDriverDetails({ ...driverDetails, [e.target.name]: e.target.value });
  };

  const handleDriverDetails = (evt) => {
    evt.preventDefault();

    if(
      !driverDetails.surname ||
      !driverDetails.firstname ||
      !driverDetails.phone_no ||
      !driverDetails.plateno ||
      !driverDetails.service_type ||
      !driverDetails.reg_date ||
      !driverDetails.address 
    ) {
      alert('All fields must be filled');
      return;
    }

    const saveDriverDetails = {
      driver_surname: driverDetails.surname,
      driver_firstname: driverDetails.firstname,
      driver_phone: driverDetails.phone_no,
      driver_plateno: driverDetails.plateno,
      driver_service_type: driverDetails.service_type,
      driver_reg_date: driverDetails.reg_date,
      driver_address: driverDetails.address,
    }

    // add new exam to the array
    newDriverDetails.push(saveDriverDetails);
    // 
    localStorage.setItem('driver', JSON.stringify(newDriverDetails)) ?? [];
    alert('Driver details saved');
    //return;

    setDriverDetails({
      surname: '',
      firstname: '',
      phone_no: '',
      plateno: '',
      service_type: '',
      reg_date: '',
      address: '',
    })
  }

  //localStorage.removeItem('driver');

  return (
    <div className = "driver">
      <form className = "driver__form" onSubmit={handleDriverDetails}>
        <header className = "driver__header">
          <h2 className = "driver__h2 center-text txt-lg">Driver's Registration Form</h2>
        </header>
        <div className = "driver__details">
          <label htmlFor="surname" className = "driver__label">SurName</label>
          <input type="text" name="surname" id="surname" className = "driver__input"  onChange = {handleDriverChange} value = {driverDetails.surname} />
        </div>
        <div className = "driver__details">
          <label htmlFor="firstname" className = "driver__label">FirstName</label>
          <input type="text" name="firstname" id="firstname" className = "driver__input"  onChange = {handleDriverChange} value = {driverDetails.firstname} />
        </div>
        <div className = "driver__details">
          <label htmlFor="phone" className = "driver__label">Phone No</label>
          <input type="text" name="phone_no" id="phone" className = "driver__input"  onChange = {handleDriverChange} value = {driverDetails.phone_no} />
        </div>
        <div className = "driver__details">
          <label htmlFor="plateno" className = "driver__label">Plate No</label>
          <input type="text" name="plateno" id="plateno" className = "driver__input" onChange = {handleDriverChange} value = {driverDetails.plateno} />
        </div>
        <div className = "driver__details">
          <label htmlFor="" className = "driver__label">Service Type</label>
          <select name="service_type" id="" className = "driver__input" onChange = {handleDriverChange} value = {driverDetails.service_type}>
            <option>Select Service Type</option>
            {
              serviceType.map( ( { value } ) => (
                <option value = {value} key = {value}>{value}</option>
              ) )
            }
          </select>
        </div>
        <div className = "driver__details">
          <label htmlFor="regdate" className = "driver__label">Registration Date</label>
          <input type="date" name="reg_date" id="regdate" className = "driver__input" onChange = {handleDriverChange} value = {driverDetails.reg_date} />
        </div>
        <div className = "driver__details">
          <label htmlFor="address" className = "driver__label">Address</label>
          <input type="text" name="address" id="address" className = "driver__input" onChange = {handleDriverChange} value = {driverDetails.address} />
        </div>
        <div className = "driver__details center-text">
          <button type = "submit" className = "driver__submit-btn">Sign Up</button>
          <button type = "button" className = "driver__back-btn"><Link to = "/" className = "driver__link">Back To Login</Link></button>
        </div>
      </form>
    </div>
  )
}
