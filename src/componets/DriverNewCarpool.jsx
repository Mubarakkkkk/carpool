import React, { useState, useEffect } from 'react'
import { PlusIcon, LocationEdit, SquareX, Timer, Settings, UsersIcon, ArrowRight } from 'lucide-react'


export const DriverNewCarpool = () => {
    const fromOrigin = [
        {value: 'Big Gate'},
        {value: 'Adesoye Hall'},
        {value: 'Olatinwo Hall'},
        {value: 'Stadium'}
    ];

    const toDestination = [
        {value: 'Big Gate'},
        {value: 'Adesoye Hall'},
        {value: 'Olatinwo Hall'},
        {value: 'Stadium'}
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
    const carpoolRideDetails = JSON.parse(localStorage.getItem('carpool_ride')) ?? [];

    //const [acceptDriverName, setAcceptDriverName] = useState('');
    //const [selectStudent, setSelectStudent] = useState([]);
    //const [selectStaff, setSelectStaff] = useState([]);
   // const [hiddenDriverName, setHiddenDriverName] = useState('');
    const [createRideModal, setCreateRideModal] = useState(true);
    // const [getCarpoolRide, setGetCarpoolRide] = useState(
    //   {
    //     driverName: '',
    //     origin: '',
    //     destination: '',
    //     date: '',
    //     time: '',
    //     maxPass: '',
    //     minPass: '',
    //     conversation: '',
    //     temperature: '',
    //     amount: ''
    //   }
    // );

    const [carpoolRide, setCarpoolRide] = useState(
        {
          from_origin: '',
          to_destination: '',
          date: '',
          time: '',
          max_passenger: '',
          min_passenger: '',
          conversation_level: '',
          temperature: '',
          amount: ''
        }
    )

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
            !carpoolRide.min_passenger ||
            !carpoolRide.conversation_level ||
            !carpoolRide.temperature ||
            !carpoolRide.amount 
        ) {
        alert('All fields must be filled');
            return;
        }

        const driverFullName = prompt('Driver\'s FullName Here...');

        const saveCarpoolDriverDetails = {
        driver_name: driverFullName,
        origin: carpoolRide.from_origin,
        destination: carpoolRide.to_destination,
        date: carpoolRide.date,
        time: carpoolRide.time,
        max_passenger: carpoolRide.max_passenger,
        min_passenger: carpoolRide.min_passenger,
        conversation_level: carpoolRide.conversation_level,
        temperature: carpoolRide.temperature,
        amount: carpoolRide.amount
        }

        // add new exam to the array
        carpoolRideDetails.push(saveCarpoolDriverDetails);
        // 
        localStorage.setItem('carpool_ride', JSON.stringify(carpoolRideDetails));
        alert('Ride details saved');

        setCarpoolRide(
            {
                from_origin: '',
                to_destination: '',
                date: '',
                time: '',
                max_passenger: '',
                min_passenger: '',
                conversation_level: '',
                temperature: '',
                amount: ''
            }
        )
    }

  return (
    <div>
        {/* Create ride modal form */}
        <div className = 'modal' >
            <form onSubmit = {handleCreateRide} className = "modal__form">
                <div className = "modal__heading">
                    <h3 className = "modal__title">Create New Ride</h3>
                    <span className = "modal__icon-cancel" onClick = { () => setCreateRideModal( (bool) => !bool ) }><SquareX /></span>
                </div>
                <div className = "modal__details">
                    <div className = "modal__title-details">
                    <LocationEdit className = "modal__icon" />
                    <p className = "modal__title-text">Route Details</p>
                    </div>
                    <div className = "modal__wrapper">
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">From</label>
                        <select name="from_origin" className = "modal__select" onChange = {handleChange} value = {carpoolRide.from_origin}>
                        <option value="">Select Origin</option>
                        {
                            fromOrigin.map( ( { value } ) => (
                            <option value = {value} key = {value}>{value}</option>
                            ) )
                        }
                        </select>
                    </div>
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">To</label>
                        <select name="to_destination" className = "modal__select" onChange = {handleChange} value = {carpoolRide.to_destination}>
                        <option value="">Select Origin</option>
                        {
                            toDestination.map( ( { value } ) => (
                            <option value = {value} key = {value}>{value}</option>
                            ) )
                        }
                        </select>
                    </div>
                    </div>
                    <div className = "modal__title-details">
                    <Timer className = "modal__icon" />
                    <p className = "modal__title-text">Schedule</p>
                    </div>
                    <div className = "modal__wrapper">
                    <div className = "modal__group">
                        <label htmlFor="date" className = "modal__label">Date</label>
                        <input type = "date" name="date" className = "modal__input" onChange = {handleChange} value = {carpoolRide.date} />
                    </div>
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">Time</label>
                        <input type = "time" name="time" className = "modal__input" onChange = {handleChange} value = {carpoolRide.time} /> 
                    </div>
                    </div>
                    <div className = "modal__title-details">
                    <UsersIcon className = "modal__icon" />
                    <p className = "modal__title-text">Ride Details</p>
                    </div>
                    <div className = "modal__wrapper">
                    <div className = "modal__group">
                        <label htmlFor="date" className = "modal__label">Max Passenger</label>
                        <input type = "number" name="max_passenger" className = "modal__input" onChange = {handleChange} value = {carpoolRide.max_passenger} />
                    </div>
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">Min Passenger</label>
                        <input type = "number" name="min_passenger" className = "modal__input" onChange = {handleChange} value = {carpoolRide.min_passenger} /> 
                    </div>
                    </div>
                    <div className = "modal__title-details">
                    <Settings className = "modal__icon" />
                    <p className = "modal__title-text">Ride Preferences</p>
                    </div>
                    <div className = "modal__wrapper">
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">Conversation Level</label>
                        <select name="conversation_level" className = "modal__select" onChange = {handleChange} value = {carpoolRide.conversation_level}>
                        <option value="">Select Conversation Level</option>
                        {
                            conversationLevel.map( ( { value } ) => (
                            <option value = {value} key = {value}>{value}</option>
                            ) )
                        }
                        </select>
                    </div>
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">Temperature</label>
                        <select name="temperature" className = "modal__select" onChange = {handleChange} value = {carpoolRide.temperature}>
                        <option value="">Select Temperature</option>
                        {
                            temperature.map( ( { value } ) => (
                            <option value = {value} key = {value}>{value}</option>
                            ) )
                        }
                        </select> 
                    </div>
                    </div>
                    <div className = "modal__wrapper">
                    <div className = "modal__group">
                        <label htmlFor="" className = "modal__label">Amount (NGN)</label>
                        <input type = "text" name="amount" className = "modal__select" onChange = {handleChange} value = {carpoolRide.amount} />
                    </div>
                    </div>
                    <div className = "modal__btn-box">
                        <button type = "button" className = "modal__btn-cancel">Cancel</button>
                        <button type = "submit" className = "modal__btn-ride">Create Ride</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
  )
}
