#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
#include <ArduinoJson.h>

// --- WiFi Configuration ---
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";

// --- Pin Definitions ---
const int MOTOR_IN1 = D1; // Pin for L298N IN1
const int MOTOR_IN2 = D2; // Pin for L298N IN2
const int SENSOR_PIN = D5; // Pin for Trigger Sensor

// --- System State ---
bool pendingRequest = false;
String motorStatus = "closed";

ESP8266WebServer server(80);

void setup() {
  Serial.begin(115200);
  
  pinMode(MOTOR_IN1, OUTPUT);
  pinMode(MOTOR_IN2, OUTPUT);
  pinMode(SENSOR_PIN, INPUT_PULLUP);
  
  stopMotor(); // Ensure motor is off at start

  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  // --- API Endpoints ---
  
  // Endpoint to check status (Dashboard polls this)
  server.on("/status", HTTP_GET, []() {
    StaticJsonDocument<200> doc;
    doc["request"] = pendingRequest;
    doc["motor"] = motorStatus;
    
    String response;
    serializeJson(doc, response);
    
    server.sendHeader("Access-Control-Allow-Origin", "*"); // Important for CORS
    server.send(200, "application/json", response);
  });

  // Endpoint to open the door
  server.on("/open", HTTP_GET, []() {
    handleOpen();
    server.sendHeader("Access-Control-Allow-Origin", "*");
    server.send(200, "text/plain", "Door Opening");
  });

  // Endpoint to close the door
  server.on("/close", HTTP_GET, []() {
    handleClose();
    server.sendHeader("Access-Control-Allow-Origin", "*");
    server.send(200, "text/plain", "Door Closing");
  });

  server.begin();
  Serial.println("HTTP Server started");
}

void loop() {
  server.handleClient();

  // Check sensor for trigger (Trigger when pin goes LOW)
  if (digitalRead(SENSOR_PIN) == LOW && motorStatus == "closed") {
    pendingRequest = true;
  }
}

// --- Motor Control Functions ---

void handleOpen() {
  Serial.println("Opening Door...");
  digitalWrite(MOTOR_IN1, HIGH);
  digitalWrite(MOTOR_IN2, LOW);
  delay(2000); // Wait 2 seconds for door to open fully
  stopMotor();
  motorStatus = "open";
  pendingRequest = false; // Reset request after action
}

void handleClose() {
  Serial.println("Closing Door...");
  digitalWrite(MOTOR_IN1, LOW);
  digitalWrite(MOTOR_IN2, HIGH);
  delay(2000); // Wait 2 seconds for door to close fully
  stopMotor();
  motorStatus = "closed";
}

void stopMotor() {
  digitalWrite(MOTOR_IN1, LOW);
  digitalWrite(MOTOR_IN2, LOW);
}
