from pyspark.sql import SparkSession
from pyspark.ml.regression import LinearRegression
from pyspark.ml.feature import VectorAssembler
from pyspark.sql.types import StructType, StructField, DoubleType

def train_model():
    spark = SparkSession.builder.appName("EcoSenseML").getOrCreate()
    
    # Generate some dummy historical data
    # features: PM2_5, PM10, temperature, humidity
    # label: AQI (next day)
    data = []
    for _ in range(1000):
        import random
        pm25 = random.uniform(10, 200)
        pm10 = random.uniform(20, 300)
        temp = random.uniform(20, 40)
        hum = random.uniform(30, 90)
        aqi_next = max(pm25, pm10) * random.uniform(0.9, 1.1)
        data.append((pm25, pm10, temp, hum, aqi_next))
        
    schema = StructType([
        StructField("PM2_5", DoubleType(), True),
        StructField("PM10", DoubleType(), True),
        StructField("temperature", DoubleType(), True),
        StructField("humidity", DoubleType(), True),
        StructField("label", DoubleType(), True),
    ])
    
    df = spark.createDataFrame(data, schema)
    
    assembler = VectorAssembler(
        inputCols=["PM2_5", "PM10", "temperature", "humidity"],
        outputCol="features"
    )
    
    output = assembler.transform(df)
    
    lr = LinearRegression(featuresCol='features', labelCol='label', maxIter=10, regParam=0.3, elasticNetParam=0.8)
    lr_model = lr.fit(output)
    
    print(f"Coefficients: {lr_model.coefficients}")
    print(f"Intercept: {lr_model.intercept}")
    
    # Save the model
    # lr_model.save("hdfs://namenode:9000/models/aqi_prediction_model")
    print("Model trained successfully.")
    
if __name__ == "__main__":
    train_model()
