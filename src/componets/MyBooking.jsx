import { ArrowRight} from 'lucide-react'
import { useState, useEffect } from 'react';

export const MyBooking = () => {
   //localStorage.removeItem('staff');
  const selectThatBookedForCarpool = JSON.parse(localStorage.getItem('booked_student_details')) ?? [];
  const selectThatBookedForCarpoolStaff = JSON.parse(localStorage.getItem('booked_staff_details')) ?? [];
  const selectThatBookedForShuttleStaff = JSON.parse(localStorage.getItem('shuttle_booked_staff_details')) ?? [];
  const selectThatBookedForShuttle = JSON.parse(localStorage.getItem('booked_student_details_shuttle')) ?? [];

 // const [studentThatBookedCarpoolMatricno, setStudentThatBookedCarpoolMatricno] = useState('');
  const [studentThatBookedCarpoolFirstname, setStudentThatBookedCarpoolFirstname] = useState('');
  const [staffThatBookedCarpoolId, setStaffThatBookedCarpoolId] = useState('');
  const [staffThatBookedShuttleId, setStaffThatBookedShuttleId] = useState('');
  const [completedBookingCarpool, setCompletedBookingCarpool] = useState(false);
  const [saveRemainCarpool, setSaveRemainCarpool] = useState([])
  const [saveRemainShuttle, setSaveRemainShuttle] = useState([])

  //
  const [saveRemainCarpoolStaff, setSaveRemainCarpoolStaff] = useState([])
  const [saveRemainShuttleStaff, setSaveRemainShuttleStaff] = useState([])

  const handleDeleteForShuttle = () => {
  const remainingBookedShuttleStudent = selectThatBookedForShuttle.filter( (stdshuttle) => stdshuttle.firstname !== studentThatBookedCarpoolFirstname );
  setSaveRemainShuttle(remainingBookedShuttleStudent);
    localStorage.setItem('booked_student_details_shuttle', JSON.stringify(remainingBookedShuttleStudent));
  }
  const handleDelete = () => {
    const remainingBookedCarpoolStudent = selectThatBookedForCarpool.filter( (stdcarpool) => stdcarpool.firstname !== studentThatBookedCarpoolFirstname );
    setSaveRemainCarpool(remainingBookedCarpoolStudent);
    localStorage.setItem('booked_student_details', JSON.stringify(remainingBookedCarpoolStudent));
  }
  // hande dele for staff carpool
  const handleDeleteStaff = () => {
    const remainingBookedCarpoolStaff = selectThatBookedForCarpoolStaff.filter( (stfcarpool) => stfcarpool.staff_id !== staffThatBookedCarpoolId );
    setSaveRemainCarpoolStaff(remainingBookedCarpoolStaff);
    localStorage.setItem('booked_staff_details', JSON.stringify(remainingBookedCarpoolStaff));
  }

  // hande dele for staff shuttle
  const handleDeleteStaffShuttle = () => {
    const remainingBookedShuttleStaff = selectThatBookedForShuttleStaff.filter( (stfshuttle) => stfshuttle.staff_id !== staffThatBookedShuttleId );
    setSaveRemainShuttleStaff(remainingBookedShuttleStaff);
    localStorage.setItem('shuttle_booked_staff_details', JSON.stringify(remainingBookedShuttleStaff));
  }

  useEffect( () => {
   
  }, [saveRemainCarpool] )

  useEffect( () => {
   
  }, [saveRemainShuttle] )

  // Staff Carpool Chahges
  useEffect( () => {
   
  }, [saveRemainCarpoolStaff] )

  useEffect( () => {
   
  }, [saveRemainShuttleStaff] )

  // const handleComplete = (mat) => {
  //   const findSuchStudentBookedCarpool = selectThatBookedForCarpool.find( (fd) => fd.matric_no === mat );
  //   setCompletedBookingCarpool({
  //     ...findSuchStudentBookedCarpool,
  //     [mat]: true
  //   })
  // }
  
  return (
    <div className = "home__booking">
        <div className = "home__booking-container">
            <header className = "home__booking-header">
                <h5 className = "home__booking-head">Staff/Student Name</h5>
                <h5 className = "home__booking-head">Staff No/Student Matric No</h5>
                <h5 className = "home__booking-head">Staff/Student Department</h5>
                <h5 className = "home__booking-head">Route</h5>
                <h5 className = "home__booking-head">Driver Name</h5>
                <h5 className = "home__booking-head">Action</h5>
            </header>

            <div className = "home__booking-content">
              <div className = "home__booking-carpool">
                <h4 className = "center-text home__booking-hd">Details for Carpool </h4>
                {
                  selectThatBookedForCarpool.map( (item) => (
                    <div className = "home__booking-row" key = {item.matric_no}>
                      <p className = "home__booking-data">{item.surname} {item.firstname}</p>
                      <p className = "home__booking-data">{item.matric_no}</p>
                      <p className = "home__booking-data">{item.department}</p>
                      <p className = "home__booking-data">{item.origin} <ArrowRight className = "home__booking-icon" /> {item.destination}</p>
                      <p className = "home__booking-data">{item.driver}</p>
                      <div>
                        <button className = "home__booking-btn-startride" >
                          {completedBookingCarpool ? 'Completed' : 'Start Ride'}
                        </button> 
                        |
                        <button className = "home__booking-btn-leaveride" onClick={ () => {setStudentThatBookedCarpoolFirstname(item.firstname); handleDelete()} }>
                          Cancel Ride
                        </button>
                      </div>
                    </div>
                  ) )
                }
              </div>

              <div className = "home__booking-carpool">
                <h4 className = "center-text home__booking-hd">Staff Details for Carpool </h4>
                {
                  selectThatBookedForCarpoolStaff.map( (item) => (
                    <div className = "home__booking-row" key = {item.staff_id}>
                      <p className = "home__booking-data">{item.surname} {item.firstname}</p>
                      <p className = "home__booking-data">{item.staff_id}</p>
                      <p className = "home__booking-data">{item.staff_dpt}</p>
                      <p className = "home__booking-data">{item.origin} <ArrowRight className = "home__booking-icon" /> {item.destination}</p>
                      <p className = "home__booking-data">{item.driver}</p>
                      <div>
                        <button className = "home__booking-btn-startride" >
                          {completedBookingCarpool ? 'Completed' : 'Start Ride'}
                        </button> 
                        <button className = "home__booking-btn-leaveride" onClick={ () => {setStaffThatBookedCarpoolId(item.staff_id); handleDeleteStaff()} }>
                          Cancel Ride
                        </button>
                      </div>
                    </div>
                  ) )
                }
              </div>

              <div className = "home__booking-shuttle">
                <h4 className = "center-text home__booking-hd">Details for Shuttle Booking System</h4>
                {
                  selectThatBookedForShuttle.map( (item) => (
                    <div className = "home__booking-row" key = {item.matric_no}>
                      <p className = "home__booking-data">{item.surname} {item.firstname}</p>
                      <p className = "home__booking-data">{item.matric_no}</p>
                      <p className = "home__booking-data">{item.department}</p>
                      <p className = "home__booking-data">{item.origin} <ArrowRight className = "home__booking-icon" /> {item.destination}</p>
                      <p className = "home__booking-data">{item.driver}</p>
                      <div>
                        <button className = "home__booking-btn-startride">
                          Start Ride
                        </button> 
                        |
                        <button className = "home__booking-btn-leaveride" onClick={ () => {setStudentThatBookedCarpoolFirstname(item.firstname); handleDeleteForShuttle()} }>
                          Cancel Ride
                        </button>
                      </div>
                    </div>
                  ) )
                }
              </div>

              <div className = "home__booking-carpool">
                <h4 className = "center-text home__booking-hd">Staff Details for Shuttle </h4>
                {
                  selectThatBookedForShuttleStaff.map( (item) => (
                    <div className = "home__booking-row" key = {item.staff_id}>
                      <p className = "home__booking-data">{item.surname} {item.firstname}</p>
                      <p className = "home__booking-data">{item.staff_id}</p>
                      <p className = "home__booking-data">{item.staff_dpt}</p>
                      <p className = "home__booking-data">{item.origin} <ArrowRight className = "home__booking-icon" /> {item.destination}</p>
                      <p className = "home__booking-data">{item.driver}</p>
                      <div>
                        <button className = "home__booking-btn-startride">
                          {completedBookingCarpool ? 'Completed' : 'Start Ride'}
                        </button> 
                        |
                        <button className = "home__booking-btn-leaveride" onClick={ () => {setStaffThatBookedShuttleId(item.staff_id); handleDeleteStaffShuttle()} }>
                          Cancel Ride
                        </button>
                      </div>
                    </div>
                  ) )
                }
              </div>
            </div>
        </div>
    </div>
  )
}
