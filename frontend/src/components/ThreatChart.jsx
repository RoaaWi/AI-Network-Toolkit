import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ThreatChart({ data }) {
    // بيانات افتراضية إذا لم يتم تمرير بيانات
    const defaultData = [
        { name: 'DDoS', value: 4 },
        { name: 'Port Scan', value: 7 },
        { name: 'Malware', value: 2 },
        { name: 'Brute Force', value: 3 },
        { name: 'Botnet', value: 1 }
    ];

    const chartData = data || defaultData;

    return (
        <div className="threat-chart-card">
            <h3>Threat Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis 
                        dataKey="name" 
                        stroke="#94a3b8"
                        tick={{ fill: '#94a3b8' }}
                    />
                    <YAxis 
                        stroke="#94a3b8"
                        tick={{ fill: '#94a3b8' }}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: '#1e293b', 
                            border: '1px solid #00ff88',
                            borderRadius: '8px',
                            color: '#fff'
                        }}
                        labelStyle={{ color: '#00ff88' }}
                    />
                    <Bar 
                        dataKey="value" 
                        fill="#00ff88"
                        radius={[4, 4, 0, 0]}
                        barSize={40}
                    >
                        {/* إضافة تدرج لوني */}
                        {chartData.map((entry, index) => (
                            <Bar 
                                key={`bar-${index}`}
                                dataKey="value"
                                fill={`rgba(0, 255, 136, ${0.5 + (entry.value / 10)})`}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
