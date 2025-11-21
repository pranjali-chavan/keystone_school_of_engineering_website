import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const db = mysql.createConnection({
    host: "localhost",
    user: "root",     // your MySQL username
    password: "pran9898",     
    database: "keystone_db"
});

db.connect(err => {
    if (err) {
        console.log("❌ MySQL not connected");
        console.log(err);
    } else {
        console.log("✅ MySQL connected");
    }
});

export default db;

