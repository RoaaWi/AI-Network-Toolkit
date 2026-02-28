import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

export const fetchDashboard = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/dashboard`);
        return response.data;
    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // بيانات افتراضية في حال فشل الاتصال
        return {
            total_open_ports: 14,
            known_services: 8,
            unknown_services: 6,
            service_distribution: {
                SSH: 4,
                HTTP: 2,
                HTTPS: 2,
                MySQL: 1,
                FTP: 1,
                Unknown: 4
            },
            ports: [
                { port: "22", service: "SSH" },
                { port: "80", service: "HTTP" },
                { port: "443", service: "HTTPS" },
                { port: "3306", service: "MySQL" },
                { port: "21", service: "Unknown" },
                { port: "8080", service: "Unknown" }
            ],
            threats_detected: 5,
            risk_score: 72,
            devices: 124,
            connections: 87
        };
    }
};
