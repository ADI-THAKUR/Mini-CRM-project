const db = require("../config/db");

const findUserByEmail = (email, callback) => {
    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        callback
    );
};

const createUser = (name, email, password, callback) => {
    db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name, email, password],
        callback
    );
};

const findUserById = (id, callback) => {
    db.query(
        "SELECT id,name,email FROM users WHERE id=?",
        [id],
        callback
    );
};

module.exports = {
    findUserByEmail,
    createUser,
    findUserById
};