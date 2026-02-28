export default function StatCard({ title, value, icon, color }) {
    return (
        <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: color + '20' }}>
                <span style={{ color: color }}>{icon}</span>
            </div>
            <div className="stat-content">
                <h3>{title}</h3>
                <p className="stat-value">{value}</p>
            </div>
        </div>
    );
}
