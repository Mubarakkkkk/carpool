import React, {useState, useEffect} from 'react'
import { PlusIcon, LocationEdit, SquareX, Timer, Settings, UsersIcon, ArrowRight } from 'lucide-react'


export const DriverNewShuttle = () => {

     const fromOrigin = [
    {value: 'Mini Campus'},
    {value: 'PS'},
  ];

  const toDestination = [
    {value: 'PS'},
    {value: 'Mini Campus'},
  ];

  const conversationLevel = [
    {value: 'friendly Chat'},
    {value: 'Deplomatic Chat'},
    {value: 'Naughty Chat'},
  ];

  const temperature = [
    {value: 'High'},
    {value: 'Medium'},
    {value: 'Low'},
  ];

    // Details of the regitered carpool
  const carpoolRideDetails = JSON.parse(localStorage.getItem('shuttle_ride')) ?? [];

  
    const [carpoolRide, setCarpoolRide] = useState(
      {
        from_origin: '',
        to_destination: '',
        date: '',
        time: '',
        max_passenger: '',
        amount: '',
        conversation_level: '',
        temperature: ''
      }
    )
  
    // useEffect(() => {
    //   // const newRegCarpool = JSON.parse(localStorage.getItem('carpool_ride'));
    //   // setCarpoolDetails(newRegCarpool);
  
    //   const allStudent = JSON.parse(localStorage.getItem('student_details'));
    //   setSelectStudent(allStudent);
  
    //   const allStaff = JSON.parse(localStorage.getItem('staff'));
    //   setSelectStaff(allStaff);
    // }, [])
  
    const handleChange = (e) => {
      setCarpoolRide({ ...carpoolRide, [e.target.name]: e.target.value });
    };
  
    // Creating a ride for carpool
    const handleCreateRide = (evt) => {
      evt.preventDefault();
  
      if(
        !carpoolRide.from_origin ||
        !carpoolRide.to_destination ||
        !carpoolRide.date ||
        !carpoolRide.time ||
        !carpoolRide.max_passenger ||
        !carpoolRide.amount ||
        !carpoolRide.conversation_level ||
        !carpoolRide.temperature 
      ) {
        alert('All fields must be filled');
        return;
      }
  
      const driverFullName = prompt('Driver\'s FullName Here...');
      if(!driverFullName) {
        return;
      }
  
      const saveCarpoolDriverDetails = {
        driver_name: driverFullName,
        origin: carpoolRide.from_origin,
        destination: carpoolRide.to_destination,
        date: carpoolRide.date,
        time: carpoolRide.time,
        max_passenger: carpoolRide.max_passenger,
        amount: carpoolRide.amount,
        conversation_level: carpoolRide.conversation_level,
        temperature: carpoolRide.temperature,
      }
  
      // add new registered booking to the array
      carpoolRideDetails.push(saveCarpoolDriverDetails);
      // 
      localStorage.setItem('shuttle_ride', JSON.stringify(carpoolRideDetails));
      alert('Ride details saved');
  
      setCarpoolRide(
        {
          from_origin: '',
          to_destination: '',
          date: '',
          time: '',
          max_passenger: '',
          amount: '',
          conversation_level: '',
          temperature: ''
        }
      )
    }

  return (
    <div>
        {/* Create Shuttle Booking System modal form */}
        <div className = "shuttle-modal">
            <form onSubmit = {handleCreateRide} className = "shuttle-modal__form">
                <div className = "shuttle-modal__heading">
                    <h3 className = "shuttle-modalal__title">Create New Shuttle Ride</h3>
                    <span className = "shuttle-modal__icon-cancel" onClick = { () => setCreateRideModal( (bool) => !bool ) }><SquareX /></span>
                </div>
                <div className = "shuttle-modal__details">
                <div className = "shuttle-modal__title-details">
                <LocationEdit className = "shuttle-modal__icon" />
                <p className = "shuttle-modal__title-text">Route Details</p>
                </div>
                <div className = "shuttle-modal__wrapper">
                <div className = "shuttle-modal__group">
                    <label htmlFor="" className = "shuttle-modal__label">From</label>
                    <select name="from_origin" className = "shuttle-modal__select" onChange = {handleChange} value = {carpoolRide.from_origin}>
                    <option value="">Select Origin</option>
                    {
                        fromOrigin.map( ( { value } ) => (
                        <option value = {value} key = {value}>{value}</option>
                        ) )
                    }
                    </select>
                </div>
                <div className = "shuttle-modal__group">
                    <label htmlFor="" className = "shuttle-modal__label">To</label>
                    <select name="to_destination" className = "shuttle-modal__select" onChange = {handleChange} value = {carpoolRide.to_destination}>
                    <option value="">Select Origin</option>
                    {
                        toDestination.map( ( { value } ) => (
                        <option value = {value} key = {value}>{value}</option>
                        ) )
                    }
                    </select>
                </div>
                </div>
                <div className = "shuttle-modal__title-details">
                <Timer className = "shuttle-modal__icon" />
                <p className = "shuttle-modal__title-text">Schedule</p>
                </div>
                <div className = "shuttle-modal__wrapper">
                    <div className = "shuttle-modal__group">
                        <label htmlFor="date" className = "shuttle-modal__label">Date</label>
                        <input type = "date" name="date" className = "shuttle-modal__input" onChange = {handleChange} value = {carpoolRide.date} />
                    </div>
                    <div className = "shuttle-modal__group">
                        <label htmlFor="" className = "shuttle-modal__label">Time</label>
                        <input type = "time" name="time" className = "shuttle-modal__input" onChange = {handleChange} value = {carpoolRide.time} /> 
                    </div>
                    </div>
                    <div className = "shuttle-modal__title-details">
                <UsersIcon className = "shuttle-mod__icon" />
                <p className = "shuttle-modal__title-text">Ride Details</p>
                </div>
                <div className = "shuttle-modal__wrapper">
                    <div className = "shuttle-modal__group">
                        <label htmlFor="date" className = "shuttle-modal__label">Max Passenger</label>
                        <input type = "number" name="max_passenger" className = "shuttle-modal__input" onChange = {handleChange} value = {carpoolRide.max_passenger} />
                    </div>
                    <div className = "shuttle-modal__group">
                        <label htmlFor="date" className = "shuttle-modal__label">Amount (NGN)</label>
                        <input type = "text" name="amount" className = "shuttle-modal__input" onChange = {handleChange} value = {carpoolRide.amount} />
                    </div>
                    
                    </div>
                    <div className = "shuttle-modal__title-details">
                    <Settings className = "shuttle-modal__icon" />
                    <p className = "shuttle-modal__title-text">Ride Preferences</p>
                </div>
                <div className = "shuttle-modal__wrapper">
                    <div className = "shuttle-modal__group">
                        <label htmlFor="" className = "shuttle-modal__label">Conversation Level</label>
                        <select name="conversation_level" className = "shuttle-modal__select" onChange = {handleChange} value = {carpoolRide.conversation_level}>
                        <option value="">Select Conversation Level</option>
                        {
                            conversationLevel.map( ( { value } ) => (
                            <option value = {value} key = {value}>{value}</option>
                            ) )
                        }
                        </select>
                    </div>
                    <div className = "shuttle-modal__group">
                        <label htmlFor="" className = "shuttle-modal__label">Temperature</label>
                        <select name="temperature" className = "shuttle-modal__select" onChange = {handleChange} value = {carpoolRide.temperature}>
                        <option value="">Select Temperature</option>
                        {
                            temperature.map( ( { value } ) => (
                            <option value = {value} key = {value}>{value}</option>
                            ) )
                        }
                        </select> 
                    </div>
                </div>
                <div className = "shuttle-modal__btn-box">
                    <button type = "button" className = "shuttle-modal__btn-cancel">Cancel</button>
                    <button type = "submit" className = "shuttle-modal__btn-ride">Create Shuttle Booking</button>
                </div>
            </div>
        </form>
    </div>
</div>
  )
}
