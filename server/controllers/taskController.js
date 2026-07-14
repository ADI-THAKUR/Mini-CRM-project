const db = require("../config/db");


// Create Task

const createTask = (req, res) => {

    const {
        title,
        description,
        priority,
        due_date,
        status,
        assigned_to
    } = req.body;

    const created_by = req.user.id;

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
    VALUES (?,?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            title,
            description,
            priority,
            due_date,
            status,
            assigned_to,
            created_by
        ],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.status(201).json({
                success: true,
                message: "Task Created Successfully"
            });

        }
    );

};


// Get All Tasks

const getTasks = (req, res) => {

    db.query(
        "SELECT * FROM tasks ORDER BY id DESC",
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result);

        }
    );

};


// Update Task

const updateTask = (req, res) => {

    const { id } = req.params;

    const {
        title,
        description,
        priority,
        due_date,
        status,
        assigned_to
    } = req.body;

    const sql = `
    UPDATE tasks
    SET
        title=?,
        description=?,
        priority=?,
        due_date=?,
        status=?,
        assigned_to=?
    WHERE id=?`;

    db.query(
        sql,
        [
            title,
            description,
            priority,
            due_date,
            status,
            assigned_to,
            id
        ],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                success: true,
                message: "Task Updated Successfully"
            });

        }
    );

};


// Delete Task

const deleteTask = (req, res) => {

    db.query(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                success: true,
                message: "Task Deleted Successfully"
            });

        }
    );

};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};