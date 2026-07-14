import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import InvoiceCard from "../components/InvoiceCard";

import {

    getInvoices,

    createInvoice,

    updateInvoice,

    deleteInvoice

} from "../services/invoiceApi";

const Invoices = () => {

    const [invoices, setInvoices] = useState([]);

    const [form, setForm] = useState({

        customer_name: "",

        mobile: "",

        service: "",

        amount: "",

        gst: "",

        payment_status: "Pending"

    });

    useEffect(() => {

        loadInvoices();

    }, []);

    const loadInvoices = async () => {

        const res = await getInvoices();

        setInvoices(res.data);

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await createInvoice(form);

        loadInvoices();

        setForm({

            customer_name: "",

            mobile: "",

            service: "",

            amount: "",

            gst: "",

            payment_status: "Pending"

        });

    };

    const changeStatus = async (id) => {

        await updateInvoice(id, {

            payment_status: "Paid"

        });

        loadInvoices();

    };

    const removeInvoice = async (id) => {

        await deleteInvoice(id);

        loadInvoices();

    };

    return (

        <DashboardLayout>

            <h1>Invoice Management</h1>

            <form onSubmit={handleSubmit}>

                <input
                    name="customer_name"
                    placeholder="Customer Name"
                    value={form.customer_name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="mobile"
                    placeholder="Mobile"
                    value={form.mobile}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="service"
                    placeholder="Service"
                    value={form.service}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={form.amount}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="gst"
                    placeholder="GST"
                    value={form.gst}
                    onChange={handleChange}
                />

                <br /><br />

                <button>

                    Create Invoice

                </button>

            </form>

            <hr />

            {

                invoices.map((invoice) => (

                    <InvoiceCard

                        key={invoice.id}

                        invoice={invoice}

                        onDelete={removeInvoice}

                        onStatus={changeStatus}

                    />

                ))

            }

        </DashboardLayout>

    );

};

export default Invoices;