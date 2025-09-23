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