import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const DashboardLayout = ({ children }) => {

    return (

        <div className="d-flex">

            <Sidebar />

            <div
                style={{
                    width: "100%",
                    minHeight: "100vh",
                    background: "#f5f5f5"
                }}
            >

                <Navbar />

                <div
                    style={{
                        padding: "20px"
                    }}
                >

                    {children}

                </div>

            </div>

        </div>

    );

};

export default DashboardLayout;