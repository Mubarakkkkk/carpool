import React, { useState, useEffect } from 'react'
import { PlusIcon, LocationEdit, SquareX, Timer, Settings, UsersIcon, ArrowRight } from 'lucide-react'

export const Carpool = () => {

  // Get previously booked students from localStorage
  const existingBookedStudents = JSON.parse(localStorage.getItem('booked_student_details')) || [];

  // Get previously booked students from localStorage
  const existingBookedStaff = JSON.parse(localStorage.getItem('booked_staff_details')) || [];
  // Details of the regitered carpool
  const carpoolRideDetails = JSON.parse(localStorage.getItem('carpool_ride')) ?? [];
  //  

  const [acceptDriverName, setAcceptDriverName] = useState('');
  const [selectStudent, setSelectStudent] = useState([]);
  const [selectStaff, setSelectStaff] = useState([]);
  const [hiddenDriverName, setHiddenDriverName] = useState('');
  const [openCarpoolDetails, setOpenCarpoolDetails] = useState(false);
  const [getCarpoolRide, setGetCarpoolRide] = useState(
    {
      driverName: '',
      origin: '',
      destination: '',
      date: '',
      time: '',
      maxPass: '',
      minPass: '',
      conversation: '',
      temperature: ''
    }
  );

  
  useEffect(() => {
    // const newRegCarpool = JSON.parse(localStorage.getItem('carpool_ride'));
    // setCarpoolDetails(newRegCarpool);

    const allStudent = JSON.parse(localStorage.getItem('student_details'));
    setSelectStudent(allStudent);

    const allStaff = JSON.parse(localStorage.getItem('staff'));
    setSelectStaff(allStaff);
  }, [])

  // Update examDetails when hiddenVal changes
  useEffect(() => {
    if (hiddenDriverName && carpoolRideDetails.length > 0) {
      const selectedCarpoolRide = carpoolRideDetails.find(car => car.driver_name === hiddenDriverName);
      if (selectedCarpoolRide) {
        setGetCarpoolRide({
          driverName: selectedCarpoolRide.driver_name,
          origin: selectedCarpoolRide.origin,
          destination: selectedCarpoolRide.destination,
          date: selectedCarpoolRide.date,
          time: selectedCarpoolRide.time,
          maxPass: selectedCarpoolRide.max_passenger,
          minPass: selectedCarpoolRide.min_passenger,
          conversation: selectedCarpoolRide.conversation_level,
          temperature: selectedCarpoolRide.temperature
          
        });
        
        setOpenCarpoolDetails(true); // Open modal when an exam is selected
      }
    }
    
  }, [hiddenDriverName]);
  
  //console.log(newRegCarpool);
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

  const [createRideModal, setCreateRideModal] = useState(false);

  const [carpoolRide, setCarpoolRide] = useState(
    {
      from_origin: '',
      to_destination: '',
      date: '',
      time: '',
      max_passenger: '',
      min_passenger: '',
      conversation_level: '',
      temperature: ''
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
      !carpoolRide.temperature 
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
        temperature: ''
      }
    )
  }

  //// Action when the join ride button is clicked
  const handleBookedCarpool = (evt) => {
    evt.preventDefault();

    const route = carpoolRideDetails.find( (selectRoute) => selectRoute.driver_name === acceptDriverName );
   
    //console.log(route)
    const studentThatBooked = prompt('Enter your matric no');
    // Find the student who booked
    const pickedSelectedStudent = selectStudent.find(
      (std) => studentThatBooked === std.matric_no
    );

    // If any student not found
    if (!pickedSelectedStudent) {
    alert('Student not found!');
    return;
  }
  
     // Create the student object to save
    const savedThePickedStudent = {
      surname: pickedSelectedStudent.surname,
      firstname: pickedSelectedStudent.firstname,
      matric_no: pickedSelectedStudent.matric_no,
      faculty: pickedSelectedStudent.faculty,
      department: pickedSelectedStudent.department,
      origin: route.origin,
      destination: route.destination,
      driver: route.driver_name
    };

    // Add the new student
    existingBookedStudents.push(savedThePickedStudent);

    // Save back to localStorage
    localStorage.setItem(
      'booked_student_details',
      JSON.stringify(existingBookedStudents)
    );

    alert('Rides Created Successfully');
  }

  //// Action when the Staff join ride button is clicked
  const handleBookedCarpoolStaff = (evt) => {
    evt.preventDefault();

    const route = carpoolRideDetails.find( (selectRoute) => selectRoute.driver_name === acceptDriverName );
   
    //console.log(route)
    const staffThatBooked = prompt('Enter your staff id');
    // Find the staff who booked
    const pickedSelectedStaff = selectStaff.find(
      (stf) => staffThatBooked === stf.staff_id
    );
    //console.log(pickedSelectedStaff);
    // If any staff not found
    if (!pickedSelectedStaff) {
    alert('Staff not found!');
    return;
  }
  
     // Create the staff object to save
    const savedThePickedStaff = {
      surname: pickedSelectedStaff.staff_surname,
      firstname: pickedSelectedStaff.staff_firstname,
      staff_id: pickedSelectedStaff.staff_id,
      staff_dpt: pickedSelectedStaff.staff_dpt,
      origin: route.origin,
      destination: route.destination,
      driver: route.driver_name
    };

    // Add the new student
    existingBookedStaff.push(savedThePickedStaff);

    // Save back to localStorage
    localStorage.setItem(
      'booked_staff_details',
      JSON.stringify(existingBookedStaff)
    );

    alert('Rides Created Successfully');
  }

  //localStorage.removeItem('booked_staff_details')
  


  return (
    <div className = "home__carpool">
      <div className = "home__carpool-top">
        <header className = "home__carpool-header">
          <h3 className = "home__carpool-h3">Carpool Rides</h3>
          <p className = "home__carpool-text">Create sustainable campus rides</p>
        </header>
        <button type = "button" className = "home__carpool-modal-btn" onClick = { () => setCreateRideModal( (bool) => !bool ) }>
          <PlusIcon className = "home__carpool-plus-icon" />
            Create Ride
        </button>
      </div>

      {
        carpoolRideDetails.map( (item) => (
          <div className = "home__view-listed-carpool-container" key = {item.driver_name}>
            <div className = "home__view-listed-carpool-box-1">
              <div className = "home__view-listed-carpool-box-2">
                <div className = "home__view-listed-carpool-box-3">
                  <LocationEdit className = "home__view-listed-carpool-icon" />
                  <p className = "home__view-listed-carpool-text-title">Route</p>
                </div>
                <div className = "home__view-listed-carpool-box-4"> <h5 className = "home__view-listed-carpool-txt">{item.origin}</h5> <ArrowRight className = "home__view-listed-carpool-icon" /> <h5 className = "home__view-listed-carpool-txt">{item.destination}</h5> </div>
                <div className = "home__view-listed-carpool-box-3">
                  <Timer className = "home__view-listed-carpool-icon" />
                  <p className = "home__view-listed-carpool-text-title">Departure</p>
                </div>
                <div className = "home__view-listed-carpool-box-4">
                  <p className = "home__view-listed-carpool-txt">{item.time}</p> |
                  <p className = "home__view-listed-carpool-txt">{item.date}</p>
                </div>
                <div className = "home__view-listed-carpool-box-4">
                  <UsersIcon className = "home__view-listed-carpool-icon" />
                  Seat <span className = "home__view-listed-carpool-txt">{item.min_passenger}</span>/<span className = "home__view-listed-carpool-txt">{item.max_passenger}</span>
                </div>
              </div>
              <div>
                <button type = "button" className = "home__view-btn" onClick={ () => setHiddenDriverName(item.driver_name) }>View Details</button>
              </div>
            </div>

            <div className = "home__driver-details-container">
              <p className = "home__driver-name">{ item.driver_name }</p>
              <div className = "home__driver-buttons">
                <form className = "home__form-btns" onSubmit={handleBookedCarpool}>
                  <button type = "submit" className = "home__btn-join" onClick={ () => setAcceptDriverName(item.driver_name) }>Join Ride</button> 
                </form>

                <form className = "home__form-btns" onSubmit={handleBookedCarpoolStaff}>
                  <button type = "submit" className = "home__btn-join" onClick={ () => setAcceptDriverName(item.driver_name) }>Staff Join Ride</button> 
                </form>
              </div>
            </div>
          </div>
        ) )
      }

      
      
      {/* Create ride modal form */}
      <div className = { createRideModal ? 'modal active' : 'modal' }>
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
            <div className = "modal__btn-box">
              <button type = "button" className = "modal__btn-cancel">Cancel</button>
              <button type = "submit" className = "modal__btn-ride">Create Ride</button>
            </div>
          </div>
        </form>
      </div>

      {/*  View form modal of carpool details registered */}
     {
      openCarpoolDetails && (
        <form className = "show-carpool-details">
          <SquareX className = "show-carpool-details__cnc" onClick={ () => setOpenCarpoolDetails(false)} />
          <input type="hidden" name="" value = { hiddenDriverName } />
          <div className = "show-carpool-details__box">
            <p>
              <span className = "show-carpool-details__text"> Driver Name:</span> <span className = "show-carpool-details__val">{getCarpoolRide.driverName}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Origin:</span> <span className = "show-carpool-details__val">{getCarpoolRide.origin}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Destination:</span> <span className = "show-carpool-details__val">{getCarpoolRide.destination}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Date:</span> <span className = "show-carpool-details__val">{getCarpoolRide.date}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Time:</span> <span className = "show-carpool-details__val">{getCarpoolRide.time}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Min Passenger:</span> <span className = "show-carpool-details__val">{getCarpoolRide.minPass}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Max :</span> <span className = "show-carpool-details__val">{getCarpoolRide.maxPass}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Conversation Level:</span> <span className = "show-carpool-details__val">{getCarpoolRide.conversation}</span>
            </p>
            <p>
              <span className = "show-carpool-details__text">Temperature:</span> <span className = "show-carpool-details__val">{getCarpoolRide.temperature}</span>
            </p>
          </div>
        </form>
      )
     }

    </div>
  )
}
