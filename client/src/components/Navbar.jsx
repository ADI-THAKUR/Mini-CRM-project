import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

const Navbar = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/");

    };

    return (

        <div
            style={{
                background: "#1976d2",
                color: "white",
                padding: "15px 25px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}
        >

            <h2>Mini CRM</h2>

            <div>

                <span>

                    Welcome {user?.name}

                </span>

                <button
                    onClick={handleLogout}
                    style={{
                        marginLeft: "20px",
                        padding: "8px 15px",
                        cursor: "pointer"
                    }}
                >

                    Logout

                </button>

            </div>

        </div>

    );

};

export default Navbar;