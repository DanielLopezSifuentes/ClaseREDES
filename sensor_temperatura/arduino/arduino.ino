// Pines
int sensorPin = A0;

int IN1 = 8;
int IN2 = 9;
int ENA = 10;

float temperatura;

void setup() {
  Serial.begin(9600);

  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(ENA, OUTPUT);
}

void loop() {

  int lectura = analogRead(sensorPin);

  float voltaje = lectura * (5.0 / 1023.0);
  temperatura = voltaje * 100; // LM35

  int pwm = 0;
  String rango = "";
  String estado = "";

  // 🔥 TUS 3 RANGOS
  if(temperatura < 25){
    pwm = 80;
    rango = "BAJO";
    estado = "Motor lento";
  }
  else if(temperatura >= 25 && temperatura <= 35){
    pwm = 150;
    rango = "MEDIO";
    estado = "Motor medio";
  }
  else{
    pwm = 255;
    rango = "ALTO";
    estado = "Motor rapido";
  }

  // Motor adelante
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  analogWrite(ENA, pwm);

  // Enviar datos a la PC
  Serial.print(temperatura);
  Serial.print(",");
  Serial.print(rango);
  Serial.print(",");
  Serial.println(estado);

  delay(2000);
}

