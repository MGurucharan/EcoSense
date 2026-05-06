FROM bitnami/spark:3.4

USER root

# Install Python dependencies
COPY requirements.txt /opt/bitnami/spark/requirements.txt
RUN pip install --no-cache-dir -r /opt/bitnami/spark/requirements.txt

COPY . /app
WORKDIR /app

# The container will run the streaming job by default
CMD ["spark-submit", "--packages", "org.apache.spark:spark-sql-kafka-0-10_2.12:3.4.0,org.mongodb.spark:mongo-spark-connector_2.12:3.0.1", "streaming_job.py"]
