import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { HomeIcon, Car, Bus, LocationEdit, Calendar, BookAlert, User2Icon} from 'lucide-react';


export const DriverDashboard = () => {

    
    const [allCarpool, setAllCarPool] = useState();
    const [allShuttler, setAllShuttler] = useState();
    const [allStudent, setAllStudent] = useState();
    useEffect( () => {
        
        const selectAllCarpool = JSON.parse(localStorage.getItem('carpool_ride')) ?? [];
        setAllCarPool(() => selectAllCarpool.length);

        const selectAllShuttler = JSON.parse(localStorage.getItem('shuttle_ride')) ?? [];
        setAllShuttler(() => selectAllShuttler.length);

        const selectAllStuent = JSON.parse(localStorage.getItem('student_details')) ?? [];
        setAllStudent(() => selectAllStuent.length);
    }, [] )

  return (
    <div className = "home__dashboard">
        <div className = "home__dashboard-top">
            <header className = "home__dashboard-header">
                <h3 className = "home__dashboard-h2">Welcome back, this is where you can join and book rides</h3>
                <p className = "home__dashboard-text">Ready for your next sustainable campus journey?</p>
            </header>
        </div>
        <div className = "home__qa">
            <h3 className = "home__heading-primary">Quick Actions</h3>
            <div className = "home__qa-box">
                <Link to = "/home/carpool" className = "home__qa-link">
                    <div className = "home__qa-item home__qa-item--1">
                        <Car className = "home__qa-icon" />
                        <h5 className = "home__qa-h5">Create a New Carpool</h5>
                        <p className = "home__p">Create a carpool ride</p>
                    </div>
                </Link>
                <Link to = "/home/shuttle" className = "home__qa-link">
                    <div className = "home__qa-item home__qa-item--2">
                        <Bus className = "home__qa-icon" />
                        <h5 className = "home__qa-h5">Create a New Shuttle Service</h5>
                        <p className = "home__p">Book campus shuttle route</p>
                    </div>
                </Link>
                <Link to = "/home/booking" className = "home__qa-link">
                    <div className = "home__qa-item home__qa-item--2">
                        <BookAlert className = "home__qa-icon" />
                        <h5 className = "home__qa-h5">All Booking</h5>
                        <p className = "home__p">All Booking Student Or Staff</p>
                    </div>
                </Link>
            </div>
        </div>
        <div className = "ride-details">
            <h3>All Available Rides</h3>
            <div className = "ride-details__box">
                <div className = "ride-details__item">
                    <Car />
                    <h5>{allCarpool}</h5>
                    <span>All Created Carpool</span>
                </div>
                <div className = "ride-details__item">
                    <Bus/>
                    <h5>{allShuttler}</h5>
                    <span>All Created Shuttler</span>
                </div>
                {/* <div className = "ride-details__item">
                    <BookAlert/>
                    <h5>{allShuttler}</h5>
                    <span>All Created Shuttler</span>
                </div> */}
                {/* <div className = "ride-details__item">
                    <User2Icon />
                    <h5>{allStudent}</h5>
                    <span>All Registered Student</span>
                </div> */}
            </div>
        </div>
    </div>
  )
}
