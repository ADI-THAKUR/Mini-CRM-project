const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

    createInvoice,

    getInvoices,

    getInvoice,

    updatePaymentStatus,

    deleteInvoice

} = require("../controllers/invoiceController");


router.post("/", auth, createInvoice);

router.get("/", auth, getInvoices);

router.get("/:id", auth, getInvoice);

router.put("/:id", auth, updatePaymentStatus);

router.delete("/:id", auth, deleteInvoice);

module.exports = router;