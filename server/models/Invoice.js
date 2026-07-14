const db = require("../config/db");

const createInvoice = (data, callback) => {

    const sql = `
    INSERT INTO invoices
    (
    customer_name,
    mobile,
    service,
    amount,
    gst,
    total_amount,
    payment_status
    )
    VALUES(?,?,?,?,?,?,?)
    `;

    db.query(sql, data, callback);

};

const getInvoices = (callback) => {

    db.query(
        "SELECT * FROM invoices ORDER BY id DESC",
        callback
    );

};

const getInvoiceById = (id, callback) => {

    db.query(
        "SELECT * FROM invoices WHERE id=?",
        [id],
        callback
    );

};

module.exports = {

    createInvoice,

    getInvoices,

    getInvoiceById

};