const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

// Load Environment Variables
dotenv.config();

// Database Connection
require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const leadRoutes = require("./routes/leadRoutes");
const taskRoutes = require("./routes/taskRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");

const app = express();



app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(morgan("dev"));



app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Mini CRM API Running Successfully 🚀"
    });
});



app.use("/api/auth", authRoutes);

app.use("/api/leads", leadRoutes);

app.use("/api/tasks", taskRoutes);

app.use("/api/invoices", invoiceRoutes);



app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});



app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });

});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server Running On Port ${PORT}`);

});