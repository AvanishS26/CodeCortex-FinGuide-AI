# GEMINI.md

## Innovio — Explainable Financial Trend Forecasting System

Innovio is a Python-based system designed to **extract financial market data, construct clean time-series datasets, and generate explainable trend forecasts** to support human decision-making in financial analysis.

The project focuses on **trend projection, risk awareness, and interpretability**, rather than deterministic stock price prediction.

---

## 1. Project Purpose

Innovio is built to answer the question:

> *“How can AI assist users in understanding market trends and uncertainty without replacing human judgment?”*

To achieve this, the system combines:

* Deterministic data ingestion
* Statistical time-series forecasting
* Optional deep learning for pattern learning
* Rule-based interpretation layers

The output is a **decision-support artifact**, not an automated trading signal.

---

## 2. Core Capabilities

### 2.1 Market Data Ingestion

Innovio uses Yahoo! Finance as a data source via the `yfinance` library to retrieve:

* **Historical OHLCV time-series data** (used for forecasting)
* **Company fundamentals and market snapshots** (used for context and UI display)

These data types are intentionally kept **separate** in the system architecture.

---

### 2.2 Dataset Creation

The dataset creation layer:

* Downloads historical daily price data
* Extracts and validates the `Date` and `Close` columns
* Outputs structured datasets suitable for time-series models

This layer is **model-agnostic** and reusable.

---

### 2.3 Trend Forecasting Engine

Innovio implements a **two-tier forecasting strategy**:

#### Primary Model: Prophet

* Used by default
* Handles trend and seasonality
* Produces confidence intervals
* Works reliably on limited historical data

#### Secondary Model: LSTM (Optional)

* Activated only when sufficient historical data is available
* Learns non-linear temporal patterns
* Used as a complementary projection, not a replacement

The system never claims price certainty. All outputs are framed as **projections with uncertainty**.

---

### 2.4 Interpretation & Explainability Layer

Raw model outputs are converted into **human-readable insights**, including:

* Trend direction (Upward / Downward / Sideways)
* Forecast horizon
* Confidence level based on uncertainty bands
* Plain-language explanations of influencing factors

This layer enables **human–AI collaboration**, allowing users to contextualize AI outputs with their own judgment.

---

## 3. Technology Stack

* **Python 3.11** — Primary development language
* **yfinance** — Market data ingestion
* **Pandas & NumPy** — Data preprocessing and analysis
* **Prophet** — Statistical time-series forecasting
* **PyTorch** — Optional LSTM-based deep learning
* **JSON** — Structured data persistence

---

## 4. Project Structure

```text
innovio/
│
├── dataset_creator.py     # Historical price data ingestion & validation
├── main.py                # Application entry point and pipeline orchestration
├── output.json            # Company snapshot & fundamental metadata
├── data/
│   ├── historical/        # Time-series datasets (Date, Close, Volume, etc.)
│   └── metadata/          # Snapshot data (company profile, fundamentals)
│
└── .venv/                 # Local Python virtual environment
```

This structure enforces **clear separation of concerns**:

* Time-series data for ML models
* Snapshot data for context and display

---

## 5. Building and Running

### 5.1 Environment Setup

Ensure Python 3.11 is installed.

Activate the virtual environment:

```bash
source .venv/bin/activate
```

---

### 5.2 Dataset Creation

To fetch and inspect historical market data:

```bash
python dataset_creator.py
```

This script:

* Downloads historical OHLCV data
* Extracts the required time-series fields
* Prepares data for forecasting models

---

## 6. Development Principles

* **Explainability First**
  Every forecast must include context, assumptions, and limitations.

* **Minimal Deep Learning**
  Deep learning is used only when it adds measurable value.

* **Separation of Concerns**
  Data ingestion, modeling, interpretation, and presentation are decoupled.

* **No Deterministic Claims**
  The system does not claim guaranteed returns or precise price prediction.

---

## 7. Intended Use

Innovio is intended for:

* Educational financial analysis
* Trend exploration and scenario understanding
* Demonstrating responsible AI in financial decision support

It is **not** designed for automated trading or financial advice.

---

## 8. Project Positioning

> Innovio assists users in understanding market trends and uncertainty by combining time-series forecasting, statistical analysis, and explainable AI outputs, enabling informed human decision-making rather than automated prediction.

---

