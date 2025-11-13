import React from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { HomeIcon, Car, Bus, Calendar, ArrowRight, MessagesSquare} from 'lucide-react';


import { DriverNewCarpool } from '../componets/DriverNewCarpool';
import { DriverNewShuttle } from '../componets/DriverNewShuttle';
import { DriverDashboard } from '../componets/DriverDashboard';
import { DriverAllBookings } from '../componets/DriverAllBookings';

export const DriverHomePage = () => {

    const [forStudentCarpool, setForStudentCarpool] = useState([])
    const [forStudentShuttle, setForStudentShuttle] = useState([])
    const [forStaffShuttle, setForStaffShuttle] = useState([])
    const [forStaffCarpool, setForStaffCarpool] = useState([])
    const [carpoolFlashing, setCarpoolFlashing] = useState(false);
    const [shuttleFlashing, setShuttleFlashing] = useState(false);

    useEffect(() => {
        const STUDENT_CARPOOL = JSON.parse(localStorage.getItem('booked_student_details')) ?? [];
        setForStudentCarpool(STUDENT_CARPOOL);
        

        const STUDENT_SHUTTLE = JSON.parse(localStorage.getItem('booked_student_shuttle_details')) ?? [];
        setForStudentShuttle(STUDENT_SHUTTLE);

        const STAFF_CARPOOL = JSON.parse(localStorage.getItem('booked_staff_details')) ?? [];
        setForStaffCarpool(STAFF_CARPOOL);

        const STAFF_SHUTTLE = JSON.parse(localStorage.getItem('shuttle_booked_staff_details')) ?? [];
        setForStaffShuttle(STAFF_SHUTTLE);

    }, [])

    useEffect(() => {
        const fsc1 = forStudentCarpool.some( fsc => fsc.status === 'upcoming');
        const fss1 = forStudentShuttle.some( fss => fss.status === 'upcoming');
        const fsc2 = forStaffCarpool.some( fsc2 => fsc2.status === 'upcoming');
        const fss2 = forStaffShuttle.some( fss2 => fss2.status === 'upcoming');
        if(fsc1 || fsc2) {
        setCarpoolFlashing(true);
        }
        else if(!fsc1 || !fsc2) {
        setCarpoolFlashing(false);
        }
        else if(fss1 || fss2){
        setShuttleFlashing(true);
        }
        else if(!fss1 || !fss2){
        setShuttleFlashing(false);
        }
    }, [forStudentCarpool, carpoolFlashing, forStudentShuttle, shuttleFlashing]);

  return (
    <div className = "home">
        <header className = "home__header">
            <div className = "home__title-box">
                <Bus className = "home__bus-icon"/> <h3 className = "home__h3">Smart Campus Carpool And Shuttle Booking System</h3>
            </div>
            <div className = "home__nav-links">
            <Link to = "/driver-home/driver-dashboard" className = "home__links">
                <div className = "home__links-details">
                <span><HomeIcon className = "home__link-icon" /></span>
                <span className = "home__link-text">Dashboard</span>
                </div>  
            </Link>
            <Link to = "/driver-home/driver-carpool" className = "home__links">
                <div className = "home__links-details">
                <span><Car className = "home__link-icon" /></span>
                <span className = "home__link-text">Carpool </span>
                </div>
            </Link>
            <Link to = "/driver-home/driver-shuttle" className = "home__links">
                <div className = "home__links-details">
                <span><Bus className = "home__link-icon" /></span>
                <span className = "home__link-text">Shuttle </span>
                </div>
            </Link>
            <Link to = "/driver-home/driver-booking" className = "home__links">
                <div className = "home__links-details">
                <span><Calendar className = "home__link-icon" /></span>
                <span className = "home__link-text">All Booking</span>
                </div>
            </Link>
            <Link to = "/" className = "home__links">
                <div className = "home__links-details">
                <span><ArrowRight className = "home__link-icon" /></span>
                <span className = "home__link-text">Log Out</span>
                </div>
            </Link>
            </div>
        </header>
        <main className = "home__main">
            <Routes>
                <Route path = "driver-dashboard" element = { <DriverDashboard /> } />
                <Route path = "driver-carpool" element = { <DriverNewCarpool /> } />
                <Route path = "driver-shuttle" element = { <DriverNewShuttle /> } />
                <Route path = "driver-booking" element = { <DriverAllBookings /> } />
                <Route index element = { <DriverDashboard /> } />
            </Routes>
        </main>
    </div>
  )
}
