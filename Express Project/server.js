import express from 'express';
import { userData } from './data.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Home Route');
});

app.get("/user", (req, res) => {
    res.json(userData);
});

app.get("/user/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const user = userData.find(u => u.id === userId);

    if (user) {
        res.json(user);
    } else {
        res.status(404).send('User Not Found');
    }
});

app.get("/about", (req, res) => {
    res.send('About Route');
});

app.get("/search", (req, res) => {
    const { userName, password } = req.query;

    const user = userData.find(
        u => u.name === userName && u.password === password
    );

    if (user) {
        res.json({
            success: true,
            message: "Login Successful",
            data: user
        });
    } else {
        res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }
});

app.post("/userpost", (req, res) => {
    const newUser = req.body;

    userData.push(newUser);

    res.status(201).json({
        success: true,
        message: "User added successfully",
        data: newUser
    });
});

app.post("/user", (req, res) => {
    let { name,city } = req.body;

    let newUser = {
        id:userData.length + 1,
        name:name,
        city:city,
    };
    if(name=="" || city==""){
        res.status(400).json({
            success: false,
            message: "Name and City are required fields"
        });
        return;
    }

    userData.push(newUser);

    res.status(201).json({
        success: true,
        message: "User added successfully",
        data: newUser
    });
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
