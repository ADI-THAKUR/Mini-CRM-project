const db = require("../config/db");

const createLead = (data, callback) => {

    const sql = `
    INSERT INTO leads
    (name,email,mobile,company,status,created_by)
    VALUES(?,?,?,?,?,?)
    `;

    db.query(sql, data, callback);

};

const getLeads = (callback) => {

    db.query(
        "SELECT * FROM leads ORDER BY id DESC",
        callback
    );

};

const updateLead = (data, callback) => {

    const sql = `
    UPDATE leads
    SET
    name=?,
    email=?,
    mobile=?,
    company=?,
    status=?
    WHERE id=?
    `;

    db.query(sql, data, callback);

};

const deleteLead = (id, callback) => {

    db.query(
        "DELETE FROM leads WHERE id=?",
        [id],
        callback
    );

};

module.exports = {

    createLead,

    getLeads,

    updateLead,

    deleteLead

};