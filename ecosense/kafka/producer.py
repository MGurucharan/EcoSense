import json
import time
import random
import os
from kafka import KafkaProducer
from datetime import datetime

KAFKA_BROKER = os.environ.get('KAFKA_BROKER', 'localhost:9092')
CITIES = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Ahmedabad", "Pune"]

def wait_for_kafka():
    while True:
        try:
            producer = KafkaProducer(
                bootstrap_servers=[KAFKA_BROKER],
                value_serializer=lambda x: json.dumps(x).encode('utf-8')
            )
            print("Connected to Kafka")
            return producer
        except Exception as e:
            print(f"Waiting for Kafka at {KAFKA_BROKER}...")
            time.sleep(5)

def generate_air_quality(city):
    return {
        "city": city,
        "timestamp": datetime.utcnow().isoformat(),
        "type": "air",
        "PM2_5": round(random.uniform(10.0, 300.0), 2),
        "PM10": round(random.uniform(20.0, 400.0), 2),
        "CO2": round(random.uniform(300.0, 800.0), 2),
        "NO2": round(random.uniform(5.0, 100.0), 2),
        "SO2": round(random.uniform(1.0, 50.0), 2),
        "temperature": round(random.uniform(15.0, 45.0), 2),
        "humidity": round(random.uniform(30.0, 90.0), 2)
    }

def generate_water_quality(city):
    return {
        "city": city,
        "timestamp": datetime.utcnow().isoformat(),
        "type": "water",
        "pH": round(random.uniform(5.5, 8.5), 2),
        "turbidity": round(random.uniform(0.5, 20.0), 2),
        "dissolved_oxygen": round(random.uniform(2.0, 10.0), 2)
    }

def generate_noise_level(city):
    return {
        "city": city,
        "timestamp": datetime.utcnow().isoformat(),
        "type": "noise",
        "dB": round(random.uniform(40.0, 120.0), 2)
    }

def main():
    producer = wait_for_kafka()
    print("Starting simulation...")
    while True:
        for city in CITIES:
            # Air
            air_data = generate_air_quality(city)
            producer.send('air-quality', value=air_data)
            
            # Water
            water_data = generate_water_quality(city)
            producer.send('water-quality', value=water_data)
            
            # Noise
            noise_data = generate_noise_level(city)
            producer.send('noise-level', value=noise_data)
            
        producer.flush()
        print(f"Sent data batch at {datetime.utcnow().isoformat()}")
        time.sleep(5)

if __name__ == "__main__":
    main()
