import React from 'react';
import './AdminContent.css';
import axios from 'axios';
import { useState } from 'react';
import edit from '../../assets/edit.png';
import bin from '../../assets/bin.png';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminContent = () => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers()
    }, []);

    const navigate = useNavigate()

    const fetchUsers = async () => {
        try {
            const response = await axios.get("http://localhost:5000/users");
            setUsers(response.data)
        } catch (error) {
        }
    }

    const handleDelete = async (id) => {
        try {
            const res = await axios.delete(`http://localhost:5000/deluser/${id}`);
            if (res.status == 200) {
                alert("User deleted");
                fetchUsers()
            }
            else {
                alert("Deletion error")
            }
        } catch (error) {
            console.log(error)
        }
        navigate("/adminHome")
    }

    const handleEdit = (id) => {
        navigate(`/edit/${id}`);
    }


    return (
        <>
            <div className="admin-content-main">
                <p>USERS LIST</p>
                <table className='user-table'>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Number</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Action</th>
                    </tr>

                    {users.map((item) => {
                        return (
                            <tr>
                                <td>{item.userid}</td>
                                <td>{item.username}</td>
                                <td>{item.number}</td>
                                <td>{item.email}</td>
                                <td>{item.password}</td>
                                <td className='action-col'>
                                    <div className="table-images">
                                        <img onClick={() => handleEdit(item.userid)} src={edit} />
                                        <img onClick={() => handleDelete(item.userid)} src={bin} />
                                    </div>
                                </td>
                            </tr>
                        )
                    })}


                </table>
                    <button className='add-btn' onClick={() => navigate("/addUser")}>Add User</button>

            </div>
        </>
    )
}

export default AdminContent
