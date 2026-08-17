const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>DevOps Docker Task</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    margin-top: 100px;
                }
                h1 {
                    color: #333;
                }
                .box {
                    border: 2px solid #333;
                    padding: 30px;
                    width: 500px;
                    margin: auto;
                    border-radius: 10px;
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h1>DevOps Docker Task</h1>
                <h2>Student Information</h2>
                <p><b>Name:</b> Tayyaba Aslam</p>
                <p><b>Student ID:</b> 2329184</p>
                <p><b>Course:</b> DevOps</p>
                <hr>
                <p>This application is running inside a Docker container.</p>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});