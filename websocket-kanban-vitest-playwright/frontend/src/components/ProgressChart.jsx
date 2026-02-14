import {
    Bar,
    BarChart,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

const palette = ["#2e5ae8", "#ff9f1c", "#22c55e"];

export default function ProgressChart({ tasks }) {
    const counts = [
        { name: "To Do", value: tasks.filter((t) => t.column === "todo").length },
        {
            name: "In Progress",
            value: tasks.filter((t) => t.column === "inProgress").length
        },
        { name: "Done", value: tasks.filter((t) => t.column === "done").length }
    ];

    const total = tasks.length || 1;
    const doneCount = counts[2].value;
    const completion = Math.round((doneCount / total) * 100);

    return (
        <aside className="chart-card">
            <h3>Progress</h3>
            <p>{completion}% of tasks complete</p>
            <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                    <BarChart data={counts}>
                        <XAxis dataKey="name" hide={false} />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                            {counts.map((entry, index) => (
                                <Cell key={entry.name} fill={palette[index]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                    <PieChart>
                        <Pie
                            data={counts}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={50}
                            outerRadius={80}
                        >
                            {counts.map((entry, index) => (
                                <Cell key={entry.name} fill={palette[index]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </aside>
    );
}
