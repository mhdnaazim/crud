import React from 'react';
import './AdminNav.css';

const AdminNav = () => {
  return (
    <>
            <div className="nav-container">
                <div className="nav-left">
                    <p>ADMIN DASHBOARD</p>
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

export default AdminNav
