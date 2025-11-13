import React from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { HomeIcon, Car, Bus, Calendar, ArrowRight, MessagesSquare} from 'lucide-react';

import { Dashboard } from '../componets/Dashboard';
import { Carpool } from '../componets/Carpool';
import { MyBooking } from '../componets/MyBooking';
import { Shuttle } from '../componets/Shuttle';

export const Home = () => {

  
  
  return (
    <div className = "home">
      <header className = "home__header">
        <div className = "home__title-box">
          <Bus className = "home__bus-icon"/> <h3 className = "home__h3">Smart Campus Carpool And Shuttle Booking System</h3>
        </div>
        <div className = "home__nav-links">
          <Link to = "/home/dashboard" className = "home__links">
            <div className = "home__links-details">
              <span><HomeIcon className = "home__link-icon" /></span>
              <span className = "home__link-text">Dashboard</span>
            </div>  
          </Link>
          <Link to = "/home/carpool" className = "home__links">
            <div className = "home__links-details">
              <span><Car className = "home__link-icon" /></span>
              <span className = "home__link-text">Carpool</span>
            </div>
          </Link>
          <Link to = "/home/shuttle" className = "home__links">
            <div className = "home__links-details">
              <span><Bus className = "home__link-icon" /></span>
              <span className = "home__link-text">Shuttle</span>
            </div>
          </Link>
          <Link to = "/home/booking" className = "home__links">
            <div className = "home__links-details">
              <span><Calendar className = "home__link-icon" /></span>
              <span className = "home__link-text">My Booking</span>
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
          <Route path = "dashboard" element = { <Dashboard /> } />
          <Route path = "carpool" element = { <Carpool /> } />
          <Route path = "shuttle" element = { <Shuttle /> } />
          <Route path = "booking" element = { <MyBooking /> } />
          <Route index element = { <Dashboard /> } />
        </Routes>
      </main>
    </div>
  )
}
