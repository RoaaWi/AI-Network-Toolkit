import random

def analyze_network():
    """بيانات مطابقة للصورة"""
    
    # نفس تنسيق الصورة بالضبط
    services = {
        "SSH": 4,
        "HTTP": 2,
        "HTTPS": 2,
        "MySQL": 1,
        "FTP": 1,
        "Unknown": 4
    }
    
    ports_data = [
        {"port": "22", "service": "SSH"},
        {"port": "80", "service": "HTTP"},
        {"port": "443", "service": "HTTPS"},
        {"port": "3306", "service": "MySQL"},
        {"port": "21", "service": "Unknown"},
        {"port": "8080", "service": "Unknown"}
    ]
    
    return {
        "total_open_ports": 14,
        "known_services": 8,
        "unknown_services": 6,
        "service_distribution": services,
        "ports": ports_data,
        "risk_score": random.randint(60, 80)
    }
