#!/usr/bin/env zsh

# Innovio Demo Script: Coca-Cola (KO) Trend Forecasting
# This script demonstrates the end-to-end pipeline: data ingestion -> forecasting -> insights.

# 1. Setup colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Innovio: Financial Trend Forecasting Demo ===${NC}"
echo -e "Target Ticker: ${GREEN}KO (Coca-Cola)${NC}
"

# 2. Activate virtual environment
if [ -d ".venv" ]; then
    echo -e "Activating virtual environment..."
    source .venv/bin/activate
else
    echo -e "Error: .venv directory not found. Please set up the environment first."
    exit 1
fi

# 3. Run the forecaster
echo -e "Running Innovio pipeline for KO...
"
python3 main.py KO

# 4. Check for generated files
echo -e "
${BLUE}=== Demo Complete ===${NC}"
if [ -f "data/historical/KO.csv" ]; then
    echo -e "Historical data saved to: ${GREEN}data/historical/KO.csv${NC}"
fi

if [ -f "data/metadata/KO.json" ]; then
    echo -e "Company metadata saved to: ${GREEN}data/metadata/KO.json${NC}"
fi

if [ -f "data/metadata/KO_forecast.png" ]; then
    echo -e "Forecast visualization saved to: ${GREEN}data/metadata/KO_forecast.png${NC}"
fi

echo -e "
You can now inspect the generated files or run another forecast."
