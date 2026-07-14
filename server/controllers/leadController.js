const db = require("../config/db");


// Create Lead

const createLead = (req, res) => {

    const {

        name,

        email,

        mobile,

        company,

        status

    } = req.body;

    const created_by = req.user.id;

    db.query(

        `INSERT INTO leads
        (name,email,mobile,company,status,created_by)
        VALUES(?,?,?,?,?,?)`,

        [

            name,

            email,

            mobile,

            company,

            status,

            created_by

        ],

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.status(201).json({

                success: true,

                message: "Lead Created"

            });

        }

    );

};




// Get Leads

const getLeads = (req, res) => {

    db.query(

        "SELECT * FROM leads",

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result);

        }

    );

};




// Update Lead

const updateLead = (req, res) => {

    const { id } = req.params;

    const {

        name,

        email,

        mobile,

        company,

        status

    } = req.body;

    db.query(

        `UPDATE leads
         SET
         name=?,
         email=?,
         mobile=?,
         company=?,
         status=?
         WHERE id=?`,

        [

            name,

            email,

            mobile,

            company,

            status,

            id

        ],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({

                success: true,

                message: "Lead Updated"

            });

        }

    );

};




// Delete Lead

const deleteLead = (req, res) => {

    db.query(

        "DELETE FROM leads WHERE id=?",

        [

            req.params.id

        ],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({

                success: true,

                message: "Lead Deleted"

            });

        }

    );

};

module.exports = {

    createLead,

    getLeads,

    updateLead,

    deleteLead

};