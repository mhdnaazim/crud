import React from "react";
import './Nav.css'

const Nav = () => {
    return(
        <>
            <div className="nav-container">
                <div className="nav-left">
                    <p>HOME PAGE</p>
                </div>
                <div className="nav-right">
                    <ul>
                        <li>HOME</li>
                        <li>PROFILE</li>
                        <li>LOGOUT</li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Nav