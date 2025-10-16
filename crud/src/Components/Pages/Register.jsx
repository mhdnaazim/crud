import React from "react";
import './Register.css'
import { Link } from "react-router-dom";

const Register = () => {
    return(
        <>
        <div className="register-container">
            <div className="reg-input-box">
                <h2>Sign Up</h2>
                <input type="text" placeholder="Username" />
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <input type="password" placeholder="Confirm Password" />
                <button>Sign Up</button>
                
                <p>Already Signed? <Link to={"/login"} className="login-link">Login</Link></p>
                
            </div>
        </div>
        </>
    )
}

export default Register