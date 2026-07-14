const db = require("../config/db");

const createTask = (data, callback) => {

    const sql = `
    INSERT INTO tasks
    (
    title,
    description,
    priority,
    due_date,
    status,
    assigned_to,
    created_by
    )
    VALUES(?,?,?,?,?,?,?)
    `;

    db.query(sql, data, callback);

};

const getTasks = (callback) => {

    db.query(
        "SELECT * FROM tasks ORDER BY id DESC",
        callback
    );

};

const updateTask = (data, callback) => {

    const sql = `
    UPDATE tasks
    SET
    title=?,
    description=?,
    priority=?,
    due_date=?,
    status=?,
    assigned_to=?
    WHERE id=?
    `;

    db.query(sql, data, callback);

};

const deleteTask = (id, callback) => {

    db.query(
        "DELETE FROM tasks WHERE id=?",
        [id],
        callback
    );

};

module.exports = {

    createTask,

    getTasks,

    updateTask,

    deleteTask

};