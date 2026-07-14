import DashboardLayout from "../layouts/DashboardLayout";

const Dashboard = () => {

    return (

        <DashboardLayout>

            <h1>Dashboard</h1>

            <hr />

            <div
                style={{
                    display: "flex",
                    gap: "20px"
                }}
            >

                <div
                    style={{
                        background: "white",
                        padding: "20px",
                        width: "250px",
                        borderRadius: "8px"
                    }}
                >

                    <h3>Total Leads</h3>

                    <h2>0</h2>

                </div>

                <div
                    style={{
                        background: "white",
                        padding: "20px",
                        width: "250px",
                        borderRadius: "8px"
                    }}
                >

                    <h3>Total Tasks</h3>

                    <h2>0</h2>

                </div>

                <div
                    style={{
                        background: "white",
                        padding: "20px",
                        width: "250px",
                        borderRadius: "8px"
                    }}
                >

                    <h3>Total Invoices</h3>

                    <h2>0</h2>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default Dashboard;