import os
import json
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, from_json, udf, struct
from pyspark.sql.types import StructType, StructField, StringType, DoubleType
from pymongo import MongoClient

KAFKA_BROKER = os.environ.get('KAFKA_BROKER', 'kafka:29092')
MONGO_URI = os.environ.get('MONGODB_URI', 'mongodb://mongo:27017/ecosense')

def get_spark_session():
    return SparkSession.builder \
        .appName("EcoSenseStreaming") \
        .getOrCreate()

# Calculate AQI based on a simple heuristic for demo
def calculate_aqi(pm25, pm10):
    # Dummy calculation
    if pm25 is None or pm10 is None: return 0.0
    return max(pm25, pm10)

aqi_udf = udf(calculate_aqi, DoubleType())

def process_batch(df, epoch_id):
    # Convert DataFrame to pandas or list of dicts and insert into Mongo
    records = df.collect()
    if not records:
        return
        
    client = MongoClient(MONGO_URI)
    db = client.get_database()
    
    air_records = []
    water_records = []
    noise_records = []
    alerts = []
    
    for row in records:
        data = row.asDict()
        record_type = data.get('type')
        if record_type == 'air':
            aqi = calculate_aqi(data.get('PM2_5'), data.get('PM10'))
            data['aqi'] = aqi
            air_records.append(data)
            
            # Check for alerts
            if aqi > 200:
                alerts.append({
                    "city": data['city'],
                    "type": "AQI Alert",
                    "severity": "maroon" if aqi > 300 else "red",
                    "message": f"High AQI detected: {aqi:.2f}",
                    "timestamp": data['timestamp'],
                    "read": False
                })
        elif record_type == 'water':
            water_records.append(data)
        elif record_type == 'noise':
            noise_records.append(data)
            
    if air_records:
        # Save to MongoDB
        db.air_quality.insert_many(air_records)
        # Update latest per city for fast dashboard access
        for r in air_records:
            db.latest_metrics.update_one(
                {"city": r["city"], "type": "air"},
                {"$set": r},
                upsert=True
            )
            
    if water_records:
        db.water_quality.insert_many(water_records)
    if noise_records:
        db.noise_level.insert_many(noise_records)
    if alerts:
        db.alerts.insert_many(alerts)
        
    client.close()

def main():
    spark = get_spark_session()
    spark.sparkContext.setLogLevel("WARN")
    
    schema = StructType([
        StructField("city", StringType(), True),
        StructField("timestamp", StringType(), True),
        StructField("type", StringType(), True),
        StructField("PM2_5", DoubleType(), True),
        StructField("PM10", DoubleType(), True),
        StructField("CO2", DoubleType(), True),
        StructField("NO2", DoubleType(), True),
        StructField("SO2", DoubleType(), True),
        StructField("temperature", DoubleType(), True),
        StructField("humidity", DoubleType(), True),
        StructField("pH", DoubleType(), True),
        StructField("turbidity", DoubleType(), True),
        StructField("dissolved_oxygen", DoubleType(), True),
        StructField("dB", DoubleType(), True),
    ])

    df = spark \
        .readStream \
        .format("kafka") \
        .option("kafka.bootstrap.servers", KAFKA_BROKER) \
        .option("subscribe", "air-quality,water-quality,noise-level") \
        .load()

    parsed_df = df.selectExpr("CAST(value AS STRING)") \
        .select(from_json("value", schema).alias("data")) \
        .select("data.*")

    query = parsed_df.writeStream \
        .foreachBatch(process_batch) \
        .start()

    query.awaitTermination()

if __name__ == "__main__":
    main()
