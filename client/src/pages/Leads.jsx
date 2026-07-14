import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import LeadCard from "../components/LeadCard";

import { getLeads, createLead, deleteLead } from "../services/leadApi";

const Leads = () => {

    const [leads, setLeads] = useState([]);

    const [form, setForm] = useState({

        name: "",

        email: "",

        mobile: "",

        company: "",

        status: "New"

    });

    useEffect(() => {

        loadLeads();

    }, []);

    const loadLeads = async () => {

        const res = await getLeads();

        setLeads(res.data);

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await createLead(form);

        loadLeads();

        setForm({

            name: "",

            email: "",

            mobile: "",

            company: "",

            status: "New"

        });

    };

    const removeLead = async (id) => {

        await deleteLead(id);

        loadLeads();

    };

    return (

        <DashboardLayout>

            <h1>Lead Management</h1>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                />

                <input
                    name="mobile"
                    placeholder="Mobile"
                    value={form.mobile}
                    onChange={handleChange}
                />

                <input
                    name="company"
                    placeholder="Company"
                    value={form.company}
                    onChange={handleChange}
                />

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >

                    <option>New</option>

                    <option>Contacted</option>

                    <option>Qualified</option>

                    <option>Lost</option>

                </select>

                <button
                    type="submit"
                >
                    Add Lead
                </button>

            </form>

            <hr />

            {

                leads.map((lead) => (

                    <LeadCard

                        key={lead.id}

                        lead={lead}

                        onDelete={removeLead}

                    />

                ))

            }

        </DashboardLayout>

    );

};

export default Leads;