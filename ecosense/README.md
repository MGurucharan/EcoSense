# EcoSense — Environmental Pollution Analysis System

A production-grade full-stack Big Data platform for real-time environmental pollution monitoring, analytics, and ML-based forecasting.

## Architecture

```
                 +-------------------+
                 |    Simulators     | (Python Producers)
                 +--------+----------+
                          |
                          v
                 +-------------------+
                 |   Apache Kafka    | (Message Broker)
                 +--------+----------+
                          |
             +------------+-------------+
             |                          |
    +--------v----------+      +--------v----------+
    | Spark Streaming   |      | Hadoop HDFS /     |
    | (Real-time AQI)   |      | Hive (Batch)      |
    +--------+----------+      +-------------------+
             |
             v
    +-------------------+
    |    MongoDB        | (Fast Storage Layer)
    +--------+----------+
             |
    +--------v----------+
    | Node.js / Express | (REST API)
    +--------+----------+
             |
    +--------v----------+
    |  React Dashboard  | (Frontend)
    +-------------------+
```

## Features
- **Real-time Ingestion**: Kafka producers simulate sensor data from 8 Indian cities every 5 seconds.
- **Big Data Processing**: PySpark streaming computes AQI and detects threshold breaches.
- **Predictive Analytics**: Spark MLlib generates 7-day AQI forecasts.
- **Live Dashboard**: React, Tailwind CSS, Chart.js, D3.js, Leaflet.js.
- **AI Chatbot**: Built-in widget for context-aware queries.
- **Dockerized**: One command deployment via Docker Compose.

## Prerequisites
- Docker and Docker Compose
- Node.js (for local dev without Docker)
- Python 3.9+ (for local dev)

## Setup & Run

### 1. Start the entire cluster
```bash
cd ecosense
docker-compose up --build
```
> **Note**: This will pull and start Zookeeper, Kafka, Hadoop (Namenode/Datanode), Spark (Master/Worker), MongoDB, Backend, Frontend, and Python Producer/Jobs containers. This requires significant RAM (16GB+ recommended).

### 2. Access the Application
- **Frontend Dashboard**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Spark Master UI**: http://localhost:8080
- **Hadoop Namenode UI**: http://localhost:9870

### 3. API Endpoints
- `GET /api/pollution/overview` - Summary stats for all cities
- `GET /api/pollution/trends?city=Delhi&days=30` - Time-series trend data
- `GET /api/predictions/:city` - 7-day ML forecast
- `GET /api/alerts` - Active pollution alerts

## Demo Mode
If you start only the backend and frontend, the system will automatically seed realistic mock data into MongoDB on startup to provide an instant, fully functional dashboard experience without waiting for the Kafka/Spark pipeline to process streams.
