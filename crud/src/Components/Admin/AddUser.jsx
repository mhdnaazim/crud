import React, { useState } from 'react';
import './AddUser.css';
import AdminNav from './AdminNav';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddUser = () => {

    const navigate = useNavigate()
    const [addUser, setAddUser] = useState({
        username: "",
        number: "",
        email: "",
        password: ""
    })


    const handleChange = (e) => {
        const { name, value } = e.target
        setAddUser((prev) => ({ ...prev, [name]: value }))
    }

    const handleSave = async () => {
        try {
            const response = await axios.post("http://localhost:5000/addusers", addUser);
            console.log(response);
            alert("User Added Successfully");
            navigate("/adminHome");
        } catch (error) {
            console.log(error);
            alert(error)
        }
    }

    return (
        <>
            <AdminNav />
            <div className="add-user-container">
                <div className="add-user-inputs">
                    <p>ADD USER</p>
                    <input onChange={handleChange} value={addUser.username} name='username' type="text" placeholder='Name' />
                    <input onChange={handleChange} value={addUser.number} name='number' type="text" placeholder='Number' />
                    <input onChange={handleChange} value={addUser.email} name='email' type="text" placeholder='Email' />
                    <input onChange={handleChange} value={addUser.password} name='password' type="text" placeholder='Password' />

                    <div className="add-user-inputs-btns">
                        <button onClick={handleSave}>ADD</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddUser
