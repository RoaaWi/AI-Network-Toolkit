import { useEffect, useState } from 'react';
import { fetchDashboard } from '../api';
import StatCard from './StatCard';
import ServiceChart from './ServiceChart';
import PortsTable from './PortsTable';
import ThreatChart from './ThreatChart';

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const dashboardData = await fetchDashboard();
            setData(dashboardData);
            setLoading(false);
        };

        loadData();
        // تحديث كل 30 ثانية
        const interval = setInterval(loadData, 30000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading Dashboard...</p>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>AI-Powered Network Dashboard</h1>
                <div className="header-badge">Real-time</div>
            </header>

            {/* الكروت العلوية - تطابق الصورة */}
            <div className="stats-grid">
                <StatCard 
                    title="Total Open Ports" 
                    value={data.total_open_ports}
                    icon="🔌"
                    color="#00ff88"
                />
                <StatCard 
                    title="Known Services" 
                    value={data.known_services}
                    icon="✅"
                    color="#00ccff"
                />
                <StatCard 
                    title="Unknown Services" 
                    value={data.unknown_services}
                    icon="❓"
                    color="#ffaa00"
                />
                <StatCard 
                    title="Risk Score" 
                    value={`${data.risk_score}%`}
                    icon="⚠️"
                    color="#ff4d4d"
                />
            </div>

            {/* قسم الخدمات والتوزيع */}
            <div className="charts-section">
                <div className="service-distribution">
                    <h2>Service Distribution</h2>
                    <div className="distribution-bars">
                        {Object.entries(data.service_distribution).map(([service, count]) => (
                            <div key={service} className="distribution-item">
                                <span className="service-name">{service}:</span>
                                <span className="service-count">{count}</span>
                            </div>
                        ))}
                    </div>
                    
                    {/* تكرار التوزيع للقسم الثاني كما في الصورة */}
                    <div className="distribution-bars second">
                        {Object.entries(data.service_distribution).map(([service, count]) => (
                            <div key={service + '-second'} className="distribution-item">
                                <span className="service-name">{service}:</span>
                                <span className="service-count">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* جدول المنافذ */}
                <PortsTable ports={data.ports} />
            </div>
        </div>
    );
}
