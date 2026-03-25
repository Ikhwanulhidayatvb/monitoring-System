import React, { useEffect, useState } from "react";
import { NavLink} from "react-router-dom";
import logo from "../logoptpn.png";
import {  useSelector } from "react-redux";

const Navbar = () => {
  
  const { user } = useSelector((state) => state.auth);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);
  return (
    <div>
      <nav
        className="navbar is-fixed-top has-shadow has-background-dark"
        role="navigation"
        aria-label="main navigation">
        <div className="navbar-brand">
          <NavLink to="/dashboard" className="navbar-item">
            <img src={logo} width="40" height="28" alt="logo" />
          </NavLink>
        <p className="has-text-light is-size-30 has-text-weight-bold mt-4">Project Management Office</p>
        </div>
          <div className="navbar-end">
            
            <div className="navbar-item">
             <span className="has-text-light has-text-weight-bold ">
                {currentTime.toLocaleTimeString()}
              </span>
              </div>
            </div>
      </nav>
    </div>
  );
};

export default Navbar;