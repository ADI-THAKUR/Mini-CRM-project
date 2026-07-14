import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { loginUser } from "../services/authApi";
import { useAuth } from "../context/authContext";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [form, setForm] = useState({

        email: "",

        password: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await loginUser(form);

            login(res.data.user, res.data.token);

            alert("Login Successful");

            navigate("/dashboard");

        }

        catch (err) {

            alert(
                err.response?.data?.message || "Login Failed"
            );

        }

    };

    return (

        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f4f4f4"
            }}
        >

            <form
                onSubmit={handleSubmit}
                style={{
                    background: "white",
                    padding: "30px",
                    width: "350px",
                    borderRadius: "10px"
                }}
            >

                <h2>Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    style={{
                        width: "100%",
                        margin: "10px 0",
                        padding: "10px"
                    }}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    style={{
                        width: "100%",
                        margin: "10px 0",
                        padding: "10px"
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "#1976d2",
                        color: "white",
                        border: "none",
                        cursor: "pointer"
                    }}
                >

                    Login

                </button>

                <p
                    style={{
                        marginTop: "15px"
                    }}
                >

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </p>

            </form>

        </div>

    );

};

export default Login;