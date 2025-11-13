import React, {useState, useEffect} from 'react'
import { PlusIcon, LocationEdit, SquareX, Timer, Settings, UsersIcon, ArrowRight } from 'lucide-react'

export const Shuttle = () => {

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

   // Get previously booked students from localStorage
  const existingBookedStudents = JSON.parse(localStorage.getItem('booked_student_details_shuttle')) || [];

  //   // Get previously booked students from localStorage
  const existingBookedStaff = JSON.parse(localStorage.getItem('shuttle_booked_staff_details')) || [];

  const [createRideModal, setCreateRideModal] = useState(false); // Show the modal form for booking shuttle
  const [acceptDriverName, setAcceptDriverName] = useState('');
  const [selectStudent, setSelectStudent] = useState([]);
  const [selectStaff, setSelectStaff] = useState([]);
  const [hiddenDriverName, setHiddenDriverName] = useState('');
  const [openCarpoolDetails, setOpenCarpoolDetails] = useState(false);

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

  useEffect(() => {
    // const newRegCarpool = JSON.parse(localStorage.getItem('carpool_ride'));
    // setCarpoolDetails(newRegCarpool);

    const allStudent = JSON.parse(localStorage.getItem('student_details'));
    setSelectStudent(allStudent);

    const allStaff = JSON.parse(localStorage.getItem('staff'));
    setSelectStaff(allStaff);
  }, [])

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
  //localStorage.removeItem('booked_student_details_shuttle')

  const stat = 'upcoming';
  //// Action when the booked shuttle button is clicked
  const handleBookedShuttle = (evt) => {
    evt.preventDefault();

    const route = carpoolRideDetails.find( (selectRoute) => selectRoute.driver_name === acceptDriverName );
   
    //console.log(route)
    const studentThatBooked = prompt('Enter your matric no');
    const makeSure = confirm('Did you agree with the amount to be paid for this ride');
    if(makeSure) {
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
      driver: route.driver_name,
      status: stat
    };

    // Add the new student
    existingBookedStudents.push(savedThePickedStudent);

    // Save back to localStorage
      localStorage.setItem(
        'booked_student_details_shuttle',
        JSON.stringify(existingBookedStudents)
      );
      alert('Successfully Booked');
      return;
    }
    else if(!makeSure) {
      return;
    }
  }

   //// Action when the Staff booked ride button is clicked
  const handleBookedShuttleStaff = (evt) => {
    evt.preventDefault();

    const route = carpoolRideDetails.find( (selectRoute) => selectRoute.driver_name === acceptDriverName );
   
    //console.log(route)
    const staffThatBooked = prompt('Enter your staff id');
    const makeSure = confirm('Did you agree with the amount to be paid for this ride');
    if(makeSure) {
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
        driver: route.driver_name,
        status: stat
      };

      // Add the new student
      existingBookedStaff.push(savedThePickedStaff);

      // Save back to localStorage
      localStorage.setItem(
        'shuttle_booked_staff_details',
        JSON.stringify(existingBookedStaff)
      );

      alert('Shuttle Rides Created Successfully');
    }
    else if(!makeSure) {
      return;
    }
  }

  return (
    <div className = "home__shuttle">
        <div className = "home__shuttle-top">
          <header className = "home__shuttle-header">
            <h3 className = "home__shuttle-h3">Shuttle Rides</h3>
            <p className = "home__shuttle-text">Create sustainable and comfortable shuttler rides</p>
          </header>
          {/* <button type = "button" className = "home__shuttle-modal-btn" onClick = { () => setCreateRideModal( (bool) => !bool ) }>
            <PlusIcon className = "home__shuttle-plus-icon" />
              Create Shuttle
          </button> */}
        </div>
  
        {
          carpoolRideDetails.map( (item) => (
            <div className = "home__view-listed-shuttle-container" key = {item.driver_name}>
              <div className = "home__view-listed-shuttle-box-1">
                <div className = "home__view-listed-shuttle-box-2">
                  <div className = "home__view-listed-shuttle-box-3">
                    <LocationEdit className = "home__view-listed-shuttle-icon" />
                    <p className = "home__view-listed-shuttle-text-title">Route</p>
                  </div>
                  <div className = "home__view-listed-shuttle-box-4"> <h5 className = "home__view-listed-shuttle-txt">{item.origin}</h5> <ArrowRight className = "home__view-listed-carpool-icon" /> <h5 className = "home__view-listed-carpool-txt">{item.destination}</h5> </div>
                  <div className = "home__view-listed-shuttle-box-3">
                    <Timer className = "home__view-listed-shuttle-icon" />
                    <p className = "home__view-listed-shuttle-text-title">Departure</p>
                  </div>
                  <div className = "home__view-listed-shuttle-box-4">
                    <p className = "home__view-listed-shuttle-txt">{item.time}</p> |
                    <p className = "home__view-listed-shuttle-txt">{item.date}</p>
                  </div>
                  <div className = "home__view-listed-shuttle-box-4">
                    <UsersIcon className = "home__view-listed-shuttle-icon" />
                    Seat <span className = "home__view-listed-shuttle-txt">{item.max_passenger}</span>
                  </div>
                  <div className = "home__view-listed-shuttle-box-4">
                    <UsersIcon className = "home__view-listed-shuttle-icon" />
                    Amount #<span className = "home__view-listed-shuttle-txt">{item.amount}</span>
                  </div>
                </div>
                <div>
                  <button type = "button" className = "home__shuttle-view-btn" onClick={ () => setHiddenDriverName(item.driver_name) }>View Details</button>
                </div>
              </div>
  
              <div className = "home__shuttle-driver-details-container">
                <p className = "home__shuttle-driver-name">{ item.driver_name }</p>
                <div className = "home__shuttle-driver-buttons">
                  <form className = "home__shuttle-form-btns" onSubmit={handleBookedShuttle}>
                    <button type = "submit" className = "home__shuttle-btn-join" onClick={ () => setAcceptDriverName(item.driver_name) }>Book Your Shuttle</button>  
                  </form>
                  <form className = "home__shuttle-form-btns" onSubmit={handleBookedShuttleStaff}>
                    <button type = "submit" className = "home__shuttle-btn-join" onClick={ () => setAcceptDriverName(item.driver_name) }>For Staff</button>  
                  </form>
                </div>
              </div>
            </div>
          ) )
        }
  
        
        
        {/* Create Shuttle Booking System modal form */}
        {/* <div className = { createRideModal ? 'shuttle-modal active' : 'shuttle-modal' }>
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
        </div> */}
  
        {/*  View form modal of carpool details registered */}
      {/* {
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
      } */}
   
    </div>
  )
}
