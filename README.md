# Solair Backend

**Node.js + Express + MongoDB + Socket.io backend for AI Solar-Wind Hybrid Monitor**

## Quick Start

1. Install dependencies  
   `npm install`
2. Configure `.env`  
   Copy `.env.example` to `.env` and set `MONGO_URI`
3. Start backend  
   `npm start`
4. ESP8266: POST metrics to `/api/metrics/receive`
5. Frontend: Connect to Socket.io at `ws://YOUR_SERVER_IP:5000` for real-time updates

## API Endpoints

- `POST /api/metrics/receive`  
  Receive metrics (from ESP8266)
- `GET /api/metrics/current`  
  Latest metrics
- `GET /api/metrics/history?range=24h`  
  Historical metrics (optional range: `12h`, `1d`, `7d`)
- `GET /api/metrics/export`  
  Download CSV of all metrics
- `GET /api/ai/status`  
  AI status and recommendations
- `POST /api/control/connect`  
  Connect Arduino/ESP
- `POST /api/control/start`  
  Start monitoring
- `POST /api/control/maintenance`  
  Run maintenance

## WebSocket

- Connect to Socket.io at `ws://YOUR_SERVER_IP:5000`
- Event: `metricsUpdate` → emits latest metric on update

## Example ESP8266 Arduino Sketch

```cpp
#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "http://YOUR_SERVER_IP:5000/api/metrics/receive";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(500);
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    String payload = "{\"solar\":{\"voltage\":12.5,\"current\":3.1,\"power\":38.75,\"health\":\"Good\"},"
                    "\"wind\":{\"voltage\":9.7,\"current\":2.6,\"speed\":5.2,\"health\":\"Good\"},"
                    "\"battery\":{\"voltage\":24.1,\"soc\":70,\"health\":90,\"healthStatus\":\"Good\"},"
                    "\"efficiency\":{\"value\":88,\"totalPower\":77.45},"
                    "\"system\":{\"overallHealth\":\"Good\",\"nextMaintenance\":\"30 days\",\"solarMaintenance\":95,\"windMaintenance\":92,\"batteryMaintenance\":88},"
                    "\"ai\":{\"status\":\"Running\",\"recommendations\":[\"All systems optimal.\"]}}";

    int httpCode = http.POST(payload);
    http.end();
  }
  delay(5000); // send every 5 seconds
}
```
