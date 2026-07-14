const db = require("../config/db");


// Create Invoice

const createInvoice = (req, res) => {

    const {

        customer_name,

        mobile,

        service,

        amount,

        gst,

        payment_status

    } = req.body;

    const total_amount =
        Number(amount) + Number(gst || 0);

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

    db.query(
        sql,
        [
            customer_name,
            mobile,
            service,
            amount,
            gst || 0,
            total_amount,
            payment_status || "Pending"
        ],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.status(201).json({

                success: true,

                message: "Invoice Created Successfully"

            });

        }
    );

};


// Get All Invoices

const getInvoices = (req, res) => {

    db.query(

        "SELECT * FROM invoices ORDER BY id DESC",

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result);

        }

    );

};


// Get Single Invoice

const getInvoice = (req, res) => {

    db.query(

        "SELECT * FROM invoices WHERE id=?",

        [req.params.id],

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            if (result.length === 0) {

                return res.status(404).json({

                    success: false,

                    message: "Invoice Not Found"

                });

            }

            res.json(result[0]);

        }

    );

};


// Update Payment Status

const updatePaymentStatus = (req, res) => {

    const { payment_status } = req.body;

    db.query(

        "UPDATE invoices SET payment_status=? WHERE id=?",

        [

            payment_status,

            req.params.id

        ],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({

                success: true,

                message: "Payment Status Updated"

            });

        }

    );

};


// Delete Invoice

const deleteInvoice = (req, res) => {

    db.query(

        "DELETE FROM invoices WHERE id=?",

        [

            req.params.id

        ],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({

                success: true,

                message: "Invoice Deleted Successfully"

            });

        }

    );

};

module.exports = {

    createInvoice,

    getInvoices,

    getInvoice,

    updatePaymentStatus,

    deleteInvoice

};