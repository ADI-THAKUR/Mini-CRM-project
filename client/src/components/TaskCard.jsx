const TaskCard = ({ task, onDelete }) => {

    return (

        <div
            style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
                background: "#fff"
            }}
        >

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
                <strong>Priority :</strong> {task.priority}
            </p>

            <p>
                <strong>Status :</strong> {task.status}
            </p>

            <p>
                <strong>Due Date :</strong> {task.due_date}
            </p>

            <button
                style={{ marginRight: "10px" }}
            >
                Edit
            </button>

            <button
                onClick={() => onDelete(task.id)}
            >
                Delete
            </button>

        </div>

    );

};

export default TaskCard;