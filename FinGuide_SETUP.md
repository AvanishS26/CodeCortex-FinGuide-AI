## FinGuide AI - Setup & Run Guide

**FinGuide AI** is an AI-assisted, educational platform for exploring stock trends, risk, and financial literacy.  
It is an **educational decision-support tool only** — it does **not** execute trades and is **not** financial advice.

---

### 1. Project Layout

- **Backend (FastAPI, Python)**: `backend/`
  - `main.py` – FastAPI app and API endpoints
  - `services/` – data fetching, forecasting, risk analysis, recommendations, education content
  - `models/schemas.py` – Pydantic models and response schemas
  - `requirements.txt` – Python dependencies
- **Frontend (React + Vite)**: `frontend/`
  - `src/App.jsx` – main UI shell
  - `src/api.js` – API helpers
  - `src/components/` – UI sections (Search, Forecast, Risk, Recommendations, Learn)
  - `vite.config.mts`, `index.html`, `package.json`

Backend runs on **http://localhost:8000**, frontend on **http://localhost:5173**.

---

### 2. Backend Setup (FastAPI)

From the project root:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Run the backend:

```bash
uvicorn main:app --reload
```

This starts the API at `http://localhost:8000`.

Quick checks:

- `http://localhost:8000/health` – health check
- Example: `GET /api/stock/AAPL?period=1mo`
- Example: `GET /api/forecast/AAPL`
- Example: `GET /api/risk/AAPL`
- Example: `POST /api/recommendations` with JSON:

```json
{
  "risk": "Medium",
  "horizon": "Short-term"
}
```

---

### 3. Frontend Setup (React + Vite)

In a **separate terminal**, from the project root:

```bash
cd frontend
npm install
npm run dev
```

This starts the React dev server at `http://localhost:5173`.

Make sure the backend (FastAPI) is running on port **8000** so the frontend can talk to it.

---

### 4. Using FinGuide AI

1. **Search**
   - Enter a symbol (e.g. `AAPL`, `MSFT`, `TSLA`) or click a quick-pick pill.
   - Choose a time window (1–12 months).
   - The app loads price history, an educational trend forecast, and a volatility-based risk snapshot.
2. **Trend Forecast (Educational)**
   - View recent prices with a simple ARIMA-style projected trend overlay.
   - Clearly labeled as **“Trend Forecast (Educational)”** and not a prediction.
3. **Risk Analysis**
   - See estimated daily volatility, period return, and a simple risk label: Low / Medium / High.
   - Read the explanation text to understand how those numbers relate to risk.
4. **Suggestions (Human-in-the-loop)**
   - Choose your risk preference (Low / Medium / High) and horizon (Short-term / Long-term).
   - Get 3–5 example stocks from a small, predefined universe, with reasoning for each.
   - You stay in control: use suggestions as prompts to think, not as instructions.
5. **Learn**
   - Explore the education panel for topics like volatility, risk, trends, and diversification.
   - Use it alongside the metrics to understand *why* they matter.

---

### 5. Educational & Safety Notes

- No brokerage or trading APIs are used.
- No buy/sell commands are issued.
- No claims of guaranteed accuracy or profit.
- All outputs (forecasts, scores, suggestions) are **simplified** and for **learning purposes only**.
- Always treat the app as a starting point for questions, not a source of personal financial advice.

