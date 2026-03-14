import {
  StockData,
  StockSymbol,
  TimeFrame,
  Prediction,
  PredictionMetrics,
  BacktestConfig,
  BacktestResult,
  BacktestMetrics,
  Trade,
  FeatureImportance,
} from '@/types';

const API_BASE = '/api';

export async function fetchMarketData(
  symbol: StockSymbol,
  interval: TimeFrame = '1d'
): Promise<StockData[]> {
  const response = await fetch(
    `${API_BASE}/market-data?symbol=${symbol}&interval=${interval}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch market data');
  }
  return response.json();
}

export async function fetchPrediction(
  symbol: StockSymbol,
  horizon: number = 1
): Promise<Prediction[]> {
  const response = await fetch(
    `${API_BASE}/predict?symbol=${symbol}&horizon=${horizon}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch prediction');
  }
  return response.json();
}

export async function fetchPredictionMetrics(
  symbol: StockSymbol
): Promise<PredictionMetrics> {
  const response = await fetch(
    `${API_BASE}/prediction-metrics?symbol=${symbol}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch prediction metrics');
  }
  return response.json();
}

export async function runBacktest(
  config: BacktestConfig
): Promise<{ results: BacktestResult[]; metrics: BacktestMetrics }> {
  const response = await fetch(`${API_BASE}/backtest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(config),
  });
  if (!response.ok) {
    throw new Error('Failed to run backtest');
  }
  return response.json();
}

export async function fetchTrades(symbol: StockSymbol): Promise<Trade[]> {
  const response = await fetch(`${API_BASE}/trades?symbol=${symbol}`);
  if (!response.ok) {
    throw new Error('Failed to fetch trades');
  }
  return response.json();
}

export async function fetchFeatureImportance(): Promise<FeatureImportance[]> {
  const response = await fetch(`${API_BASE}/feature-importance`);
  if (!response.ok) {
    throw new Error('Failed to fetch feature importance');
  }
  return response.json();
}
