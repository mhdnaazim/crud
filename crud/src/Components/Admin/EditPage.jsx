import React from 'react';
import './EditPage.css';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';
import AdminNav from './AdminNav';

const EditPage = () => {

    const [updatedData, setUpdatedData] = useState({
        username: "",
        number: "",
        email: "",
        password: ""
    })

    const { id } = useParams();

    const fetchUserDetails = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/users/${id}`)
            console.log(response);
            setUpdatedData({
                username: response.data[0].username,
                number: response.data[0].number,
                email: response.data[0].email,
                password: response.data[0].password
            })

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchUserDetails()
    }, [])

    const handlechange = (e) => {
        const { name, value } = e.target
        setUpdatedData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSave = async () => {
        try {
            const response = await axios.put(`http://localhost:5000/users/${id}`, updatedData)
            console.log(response);
            if (response.status == 200) {
                alert("User Updated successfully");
            } else {
                alert("error updating user");
            }
        } catch (error) {
            console.log(error);
            alert(error)
        }
    }

    return (
        <>
        <AdminNav/>
            <div className="editpage-container">
                <div className="editpage-inputs">
                    <p>EDIT</p>
                    <input onChange={handlechange} value={updatedData.username} name='username' type="text" placeholder='Name' />
                    <input onChange={handlechange} value={updatedData.number} name='number' type="text" placeholder='Number' />
                    <input onChange={handlechange} value={updatedData.email} name='email' type="text" placeholder='Email' />
                    <input onChange={handlechange} value={updatedData.password} name='password' type="text" placeholder='Password' />

                    <div className="editpage-inputs-btns">
                        <button>Reset</button>
                        <button onClick={handleSave}>Save Changes</button>
                    </div>
                </div>
            </div>
        </>
    )
}
export default EditPage
