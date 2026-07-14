import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../services/authApi";

const Register = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        name: "",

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

            const res = await registerUser(form);

            alert(res.data.message);

            navigate("/");

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Registration Failed"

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
                    width: "380px",
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,.2)"
                }}
            >

                <h2
                    style={{
                        textAlign: "center"
                    }}
                >

                    Register

                </h2>

                <input

                    type="text"

                    name="name"

                    placeholder="Full Name"

                    value={form.name}

                    onChange={handleChange}

                    style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "20px"
                    }}

                />

                <input

                    type="email"

                    name="email"

                    placeholder="Email"

                    value={form.email}

                    onChange={handleChange}

                    style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "15px"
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
                        padding: "10px",
                        marginTop: "15px"
                    }}

                />

                <button

                    style={{
                        width: "100%",
                        marginTop: "20px",
                        padding: "12px",
                        background: "#1976d2",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer"
                    }}

                >

                    Register

                </button>

                <p
                    style={{
                        marginTop: "20px",
                        textAlign: "center"
                    }}
                >

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </p>

            </form>

        </div>

    );

};

export default Register;