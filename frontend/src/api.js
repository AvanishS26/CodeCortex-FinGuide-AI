const BASE_URL = "http://localhost:8001";

async function handleResponse(res) {
  if (!res.ok) {
    let message = "Unexpected error from server.";
    try {
      const data = await res.json();
      if (data?.detail) message = Array.isArray(data.detail) ? data.detail[0].msg || data.detail[0] : data.detail;
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }
  return res.json();
}

export async function fetchStockHistory(symbol, period = "1mo") {
  const res = await fetch(`${BASE_URL}/api/stock/${encodeURIComponent(symbol)}?period=${encodeURIComponent(period)}`);
  return handleResponse(res);
}

export async function fetchForecast(symbol, period = "3mo", horizonDays = 7) {
  const res = await fetch(
    `${BASE_URL}/api/forecast/${encodeURIComponent(symbol)}?period=${encodeURIComponent(
      period
    )}&horizon_days=${encodeURIComponent(horizonDays)}`
  );
  return handleResponse(res);
}

export async function fetchRisk(symbol, period = "3mo") {
  const res = await fetch(`${BASE_URL}/api/risk/${encodeURIComponent(symbol)}?period=${encodeURIComponent(period)}`);
  return handleResponse(res);
}

export async function fetchRecommendations(preferences) {
  const res = await fetch(`${BASE_URL}/api/recommendations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(preferences),
  });
  return handleResponse(res);
}

export async function fetchEducation(context) {
  const url = context ? `${BASE_URL}/api/education?context=${encodeURIComponent(context)}` : `${BASE_URL}/api/education`;
  const res = await fetch(url);
  return handleResponse(res);
}

export async function fetchTrendForecast(symbol, period = "5y", horizonDays = 30) {
  const res = await fetch(
    `${BASE_URL}/api/trend-forecast/${encodeURIComponent(symbol)}?period=${encodeURIComponent(
      period
    )}&horizon_days=${encodeURIComponent(horizonDays)}`
  );
  return handleResponse(res);
}

