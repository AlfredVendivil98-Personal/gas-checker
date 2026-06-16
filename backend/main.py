from playwright.sync_api import sync_playwright
from fastapi import FastAPI
import pandas as pd
import math
import os

app = FastAPI()

def distance(lat_dest: float, lng_dest: float, lat_dep: float, lng_dep: float) -> float:
    #Haversine formula to determine distances
    R = 6371  # Earth radius in km
    lat_dest, lng_dest, lat_dep, lng_dep = map(math.radians, [lat_dest, lng_dest, lat_dep, lng_dep])

    x_dist = lat_dest - lat_dep
    y_dist = lng_dest - lng_dep

    a = math.sin(x_dist / 2) ** 2 + math.cos(lat_dep) * math.cos(lat_dest) * math.sin(y_dist / 2) ** 2

    radial_dist = R * 2 * math.asin(math.sqrt(a))
    return radial_dist

@app.get("/api/stations")
def get_stations(lat: float, lng: float, max_dist: float = 5.0, n: int = 10):
    url = 'https://regieessencequebec.ca/'

    data_name = "stations.xlsx"

    #Download xlsx file from regieessence.qc
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto(url)

        page.click('.menu-toggle')

        with page.expect_download() as download_info:
            page.click('.doc-link')
        download = download_info.value
        download.path()
        download.save_as(data_name)

        browser.close()

    df = pd.read_excel(data_name)
    os.remove(data_name)

    #Filter out null values and convert to floats
    df = df[df['Prix Régulier'] != "N/D"]
    df["Prix Régulier"] = df["Prix Régulier"].str[:-1]
    df["Prix Régulier"] = df["Prix Régulier"].astype(float)

    #Convert all stations to a dict
    stations = df.to_dict(orient="records")

    #Filter for stations that are below max distance
    near_stations = []
    for station in stations:
        dist = distance(station["Latitude"], station["Longitude"], lat, lng)
        if dist <= max_dist:
            station["distance"] = dist
            near_stations.append(station)

    #Take smallest n stations by price
    out = sorted(near_stations, key=lambda s: s["Prix Régulier"])[:n]

    #Compute dx/dy direction vectors for map (normalized to [-1, 1])
    max_lng_delta = max((abs(s["Longitude"] - lng) for s in near_stations), default=1) or 1
    max_lat_delta = max((abs(s["Latitude"] - lat) for s in near_stations), default=1) or 1

    #Map to frontend-expected field names
    result = []
    for i, s in enumerate(out):
        result.append({
            "id": i + 1,
            "name": s.get("Nom", f"Station {i + 1}"),
            "address": s.get("Adresse", ""),
            "price": s["Prix Régulier"],
            "distance": s["distance"],
            "dx": (s["Longitude"] - lng) / max_lng_delta,
            "dy": (lat - s["Latitude"]) / max_lat_delta,
        })

    return result
