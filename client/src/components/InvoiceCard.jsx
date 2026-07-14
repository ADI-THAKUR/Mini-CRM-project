const InvoiceCard = ({ invoice, onDelete, onStatus }) => {

    return (

        <div
            style={{
                border: "1px solid #ddd",
                marginBottom: "15px",
                padding: "20px",
                borderRadius: "10px",
                background: "#fff"
            }}
        >

            <h3>{invoice.customer_name}</h3>

            <p>Mobile : {invoice.mobile}</p>

            <p>Service : {invoice.service}</p>

            <p>Amount : ₹ {invoice.amount}</p>

            <p>GST : ₹ {invoice.gst}</p>

            <h4>Total : ₹ {invoice.total_amount}</h4>

            <p>

                Status :

                <strong>

                    {invoice.payment_status}

                </strong>

            </p>

            <button
                onClick={() =>
                    onStatus(invoice.id)
                }
                style={{
                    marginRight: "10px"
                }}
            >

                Mark Paid

            </button>

            <button
                onClick={() =>
                    onDelete(invoice.id)
                }
            >

                Delete

            </button>

        </div>

    );

};

export default InvoiceCard;