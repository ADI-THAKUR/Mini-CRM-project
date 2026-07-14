const LeadCard = ({ lead, onDelete }) => {

    return (

        <div
            style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
                background: "#fff"
            }}
        >

            <h3>{lead.name}</h3>

            <p>Email : {lead.email}</p>

            <p>Mobile : {lead.mobile}</p>

            <p>Company : {lead.company}</p>

            <p>Status : {lead.status}</p>

            <button
                style={{
                    marginRight: "10px"
                }}
            >
                Edit
            </button>

            <button
                onClick={() => onDelete(lead.id)}
            >
                Delete
            </button>

        </div>

    );

};

export default LeadCard;