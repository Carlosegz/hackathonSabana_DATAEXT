from __future__ import annotations

import random
import csv
from datetime import datetime, timedelta
from pathlib import Path
from typing import List
import pandas as pd
import numpy as np
import httpx
import joblib

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Guardian Quebrada API",
    description="Servicio de predicción simplificado para el monitoreo de quebradas e inundaciones.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionResponse(BaseModel):
    tipo_de_riesgo: str
    probabilidad: int
    recomendaciones: List[str]
    generado_en: datetime


RECOMMENDATIONS = {
    "Bajo": [
        "Mantén los cauces y rejillas libres de residuos.",
        "Comparte el informe con líderes comunitarios.",
        "Verifica sensores y estaciones una vez por semana.",
    ],
    "Medio": [
        "Coordina simulacros de evacuación y rutas seguras.",
        "Monitorea el caudal cada 6 horas.",
        "Refuerza taludes y puntos críticos de erosión.",
    ],
    "Alto": [
        "Activa el plan de emergencia comunitario.",
        "Despliega radios y equipos de comunicación.",
        "Traslada bienes esenciales a zonas seguras.",
    ],
}

DEFAULT_LATITUDE = 4.968338591421804
DEFAULT_LONGITUDE = -73.89965716797657


@app.get("/api/prediction", response_model=PredictionResponse)
async def get_prediction(
    latitude: float = Query(DEFAULT_LATITUDE),
    longitude: float = Query(DEFAULT_LONGITUDE),
) -> PredictionResponse:
    """Generate a prediction to simulate the ML model output with real time data"""
    csv_path = Path(__file__).parent / "data" / "logistic_regression_coefficients_with_monthSep.csv"
    coefData = pd.read_csv(csv_path)
    # Transform coefficients into a dictionary
    coefficients = {row['Feature']: float(row['Coefficient']) for index, row in coefData.iterrows()}
    feature_values = {}
    # Start Getting all the real time values for prediction
    # Load mining data
    with open(Path(__file__).parent / "data" / "mining.txt", "r") as f:
        miningLines = f.readlines()[0].strip()
        miningValue = float(miningLines.split(',')[0])
        miningTrimestere = int(miningLines.split(',')[1])
        # With date as Y-m-d
        miningDueUpdate = datetime.strptime(miningLines.split(',')[2], "%Y-%m-%d")

    if datetime.now() > miningDueUpdate: # Update with formula
        mu =  77942.8186 # Observed in Data
        sigma = 37596.3689 # Observed in Data
        S_0 = miningValue
        S = []
        for i in range(1000):
            z = np.random.normal(loc = 0.0, scale = 1.0, size = 1)
            St = S_0*np.exp((mu - sigma**2 / 2) + sigma*z)
            S += [St] 
        prediction = np.mean(S)
        miningValue = prediction
    
    # Update the mining information
    with open(Path(__file__).parent / "data" / "mining.txt", "w") as f:
        f.write(f"{miningValue},{miningTrimestere},{(miningDueUpdate + timedelta(days=90)).strftime('%Y-%m-%d')}")
    
    feature_values["Volúmenes de explotación"] = miningValue

    # Get precipitation, humidity, wind speed and wind direction from open-meteo API (all with the mean of last 30 days)
    async with httpx.AsyncClient(timeout=10.0) as client:
        weatherResponse = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": latitude,
                "longitude": longitude,
                "hourly": "precipitation,relative_humidity_2m,wind_speed_10m,wind_direction_10m",
                "timezone": "America/Bogota",
                "past_days": 30,
            },
        )
        weatherData = weatherResponse.json()
        # Now get the total mean for each feature
        feature_values["AvgMonthlyPrecipitation"] = np.mean(weatherData.get("hourly", {}).get("precipitation", []))
        feature_values["wind_direction_10m (°)"] = np.mean(weatherData.get("hourly", {}).get("wind_direction_10m", []))
        feature_values["wind_speed_10m (km/h)"] = np.mean(weatherData.get("hourly", {}).get("wind_speed_10m", []))
        feature_values["relative_humidity_2m (%)"] = np.mean(weatherData.get("hourly", {}).get("relative_humidity_2m", []))

        # Load the Scaler
        standardizer_path = Path(__file__).parent / "models" / "scaler.joblib"
        scaler = joblib.load(standardizer_path)
        # Prepare data for scaling
        featuresDf = pd.DataFrame([feature_values])
        # Order the columns as per the coefficients keys
        featuresDf = featuresDf[['AvgMonthlyPrecipitation','Volúmenes de explotación','wind_direction_10m (°)','wind_speed_10m (km/h)','relative_humidity_2m (%)']]
        scaledFeatures = scaler.transform(featuresDf)
        featuresNewDf = pd.DataFrame(scaledFeatures, columns=list(feature_values.keys()))
        feature_values = featuresNewDf.iloc[0].to_dict()

        # Add the month Dummies
        current_month = datetime.now().month
        for month in range(2, 13):
            feature_name = f"Month_{month}"
            if month == current_month:
                feature_values[feature_name] = 1.0
            else:
                feature_values[feature_name] = 0.0

    # Aggregating Intercept
    feature_values["Intercept"] = 1.0

    # Calculate the probability using the logistic regression formula
    z = sum(coefficients[feature] * feature_values[feature] for feature in coefficients)
    probability = 1 / (1 + np.exp(-z)) * 100
    probability = int(probability)
    if probability >= 70:
        risk = "Alto"
    elif probability >= 35:
        risk = "Medio"
    else:
        risk = "Bajo"

    return PredictionResponse(
        tipo_de_riesgo=risk,
        probabilidad=probability,
        recomendaciones=RECOMMENDATIONS[risk],
        generado_en=datetime.utcnow(),
    )


@app.get("/api/logistic-results")
async def logistic_results(
    latitude: float = Query(DEFAULT_LATITUDE),
    longitude: float = Query(DEFAULT_LONGITUDE),
):
    csv_path = Path(__file__).parent / "data" / "logistic_regression_coefficients_with_monthSep.csv"
    with csv_path.open(encoding="utf-8-sig", newline="") as csvfile:
        reader = csv.DictReader(csvfile)
        coefficients = [
            {
                "feature": row["Feature"],
                "coefficient": float(row["Coefficient"]),
                "odds_ratio": float(row["Odds_Ratio"]),
            }
            for row in reader
        ]
    return {"coefficients": coefficients}


@app.get("/api/two-weeks-precipitation")
async def two_weeks_precipitation(
    latitude: float = Query(DEFAULT_LATITUDE),
    longitude: float = Query(DEFAULT_LONGITUDE),
):
    async with httpx.AsyncClient(timeout=10.0) as client:
        oneweekResponse = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": latitude,
                "longitude": longitude,
                "hourly": "precipitation",
                "timezone": "America/Sao_Paulo",
                "past_days": 7,
                "forecast_days": 0,
            },
        )
        twoweekResponse = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": latitude,
                "longitude": longitude,
                "hourly": "precipitation",
                "timezone": "America/Sao_Paulo",
                "start_date": (datetime.now() - timedelta(weeks=2)).strftime("%Y-%m-%d"),
                "end_date": (datetime.now() - timedelta(weeks=1)).strftime("%Y-%m-%d"),
            },
        )
    oneweekData = oneweekResponse.json()
    twoweekData = twoweekResponse.json()
    last_week_total = sum(oneweekData.get("hourly", {}).get("precipitation", []))

    # Process two weeks' precipitation data
    two_weeks_data = twoweekData.get("hourly", {}).get("precipitation", [])
    two_weeks_total = sum(two_weeks_data)

    # Calculate the change in precipitation as a percentage
    if two_weeks_total != 0.0:
        change_percentage = ((last_week_total - two_weeks_total) / two_weeks_total) * 100
    else:
        change_percentage = 0.0

    return {"precipitation-week": last_week_total, "change-percentage": round(change_percentage, 2)}
