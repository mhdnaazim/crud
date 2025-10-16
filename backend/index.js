import express, { response } from 'express';
import mysql from 'mysql2';
import cors from 'cors';

const app = express()

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "sql123",
    database: "test"
})

db.connect((error) => {
    if (error) {
        console.log(error);
    } else {
        console.log("Connection Successfull");
    }
})


// Fetch Users 
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (error, result) => {
        if (error) {
            console.log(error);
            res.status(500).json("Serverside Error")
        } else {
            res.status(200).json(result)
        }

    })
})

//Delete Users
app.delete("/deluser/:id", (req, res) => {
    const id = req.params.id

    const sql = "DELETE FROM users WHERE userid= ?";
    db.query(sql, id, (error, result) => {
        if (error) {
            console.log(error)
            res.status(500).json(error, "Server Error")
        } else {
            console.log("Success");
            res.status(200).json("working")
        }
    })
})

//Edit User Data
app.get("/users/:id", (req, res) => {
    const id = req.params.id
    const sql = "SELECT * FROM users WHERE userid= ?";
    
    db.query(sql, id, (error, result) => {
        if (error) {
            console.log(error)
            res.status(500).json(error, "Server Error")
        } else {
            console.log("Success");
            res.status(200).json(result)
        }
    })
})

//Push Edited User Data
app.put("/users/:id", (req, res) => {
    const id = req.params.id;
    const { username, number, email, password } = req.body

    const values = [
        username,
        number,
        email,
        password,
        id
    ]

    const sql = `UPDATE users SET username = ?, number = ?, email = ?, password = ? WHERE userid = ?`;

    db.query(sql, values, (error, result) => {
        if (error) {
            console.log(error);
            res.status(500).json(error, "Serverside Error")
        } else {
            console.log("Success");
            res.status(200).json("User updated Successfully")
        }
    })

})

//Add User
app.post("/addusers", (req, res) => {

    const {username, number, email, password } = req.body

    const values = [
        username,
        number,
        email,
        password
    ]
    console.log(values);
    

    const sql = "INSERT INTO users (username, number, email, password) VALUES (?, ?, ?, ?)";

    db.query(sql, values, (error, result) => {
        if (error) {
            console.log(error);
            res.status(500).json(error, "Serverside Error");
        } else {
            console.log("Success");
            res.status(200).json("User Added Successfully");
        }
    })
})

const port = 5000

app.listen(port, () => {
    console.log(`Server connected to port ${port}`);
})