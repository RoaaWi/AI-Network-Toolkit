# AI Network Toolkit

AI-powered network monitoring dashboard built with FastAPI (Backend) and React + Vite (Frontend).

## 📸 Dashboard Preview

![AI Network Toolkit](assets/dashboard-preview.png)

## 🚀 Features

- Real-time network statistics
- AI-based risk score simulation
- Open ports monitoring
- Service distribution analysis
- Auto refresh every 30 seconds
- Responsive dark UI
- Clean modular architecture

---

## 🏗️ Project Structure

```
ai-network-toolkit/
├── backend/
│   ├── app.py
│   ├── scanner.py
│   ├── ai_model.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🧠 Tech Stack

### Backend
- FastAPI
- Uvicorn
- Scikit-learn (AI simulation)
- Pandas
- NumPy

### Frontend
- React
- Vite
- Axios
- Recharts

---

## ⚙️ Installation & Run

### 1️⃣ Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

Backend runs at:

```
http://127.0.0.1:8000
```

---

### 2️⃣ Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔄 API Endpoint

```
GET /dashboard
```

Returns:

```json
{
  "total_open_ports": 14,
  "known_services": 8,
  "unknown_services": 6,
  "service_distribution": {...},
  "ports": [...],
  "risk_score": 72,
  "devices": 124,
  "connections": 87
}
```

---

## 📊 Future Improvements

- Real Nmap integration
- ML-based anomaly detection
- Authentication system
- Docker deployment
- Cloud deployment (AWS / Azure)

---

## 👩‍💻 Author

Cybersecurity Student  
AI-driven security enthusiast

---

## 📜 License

This project is for educational and portfolio purposes.
