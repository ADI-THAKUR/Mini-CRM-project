import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import TaskCard from "../components/TaskCard";

import { getTasks, createTask, deleteTask } from "../services/taskApi";

const Tasks = () => {

    const [tasks, setTasks] = useState([]);

    const [form, setForm] = useState({

        title: "",

        description: "",

        priority: "Medium",

        due_date: "",

        status: "Pending",

        assigned_to: 1

    });

    useEffect(() => {

        loadTasks();

    }, []);

    const loadTasks = async () => {

        const res = await getTasks();

        setTasks(res.data);

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await createTask(form);

        loadTasks();

        setForm({

            title: "",

            description: "",

            priority: "Medium",

            due_date: "",

            status: "Pending",

            assigned_to: 1

        });

    };

    const removeTask = async (id) => {

        await deleteTask(id);

        loadTasks();

    };

    return (

        <DashboardLayout>

            <h1>Task Management</h1>

            <form onSubmit={handleSubmit}>

                <input

                    name="title"

                    placeholder="Title"

                    value={form.title}

                    onChange={handleChange}

                />

                <br /><br />

                <textarea

                    name="description"

                    placeholder="Description"

                    value={form.description}

                    onChange={handleChange}

                />

                <br /><br />

                <select

                    name="priority"

                    value={form.priority}

                    onChange={handleChange}

                >

                    <option>Low</option>

                    <option>Medium</option>

                    <option>High</option>

                </select>

                <br /><br />

                <input

                    type="date"

                    name="due_date"

                    value={form.due_date}

                    onChange={handleChange}

                />

                <br /><br />

                <select

                    name="status"

                    value={form.status}

                    onChange={handleChange}

                >

                    <option>Pending</option>

                    <option>In Progress</option>

                    <option>Completed</option>

                </select>

                <br /><br />

                <button>

                    Create Task

                </button>

            </form>

            <hr />

            {

                tasks.map((task) => (

                    <TaskCard

                        key={task.id}

                        task={task}

                        onDelete={removeTask}

                    />

                ))

            }

        </DashboardLayout>

    );

};

export default Tasks;