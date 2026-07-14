import { Link } from "react-router-dom";

const Sidebar = () => {

    return (

        <div
            style={{
                width: "220px",
                minHeight: "100vh",
                background: "#222",
                color: "white",
                padding: "20px"
            }}
        >

            <h2>CRM</h2>

            <hr />

            <p>

                <Link
                    to="/dashboard"
                    style={{
                        color: "white",
                        textDecoration: "none"
                    }}
                >
                    Dashboard
                </Link>

            </p>

            <p>

                <Link
                    to="/leads"
                    style={{
                        color: "white",
                        textDecoration: "none"
                    }}
                >
                    Leads
                </Link>

            </p>

            <p>

                <Link
                    to="/tasks"
                    style={{
                        color: "white",
                        textDecoration: "none"
                    }}
                >
                    Tasks
                </Link>

            </p>

            <p>

                <Link
                    to="/invoices"
                    style={{
                        color: "white",
                        textDecoration: "none"
                    }}
                >
                    Invoices
                </Link>

            </p>

        </div>

    );

};

export default Sidebar;