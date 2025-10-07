import paho.mqtt.client as mqtt
from gpiozero import LED

led = LED(17)  # GPIO17 (Pin 11)

BROKER = "localhost"
TOPIC = "led/control"

def on_message(client, userdata, msg):
    message = msg.payload.decode()
    print(f"Received message: {message}")

    if message.lower() == "on":
        led.on()
        print("LED ON")
    elif message.lower() == "off":
        led.off()
        print("LED OFF")

client = mqtt.Client()
client.on_message = on_message

client.connect(BROKER, 1883, 60)
client.subscribe(TOPIC)

print("Waiting for messages on topic:", TOPIC)
client.loop_forever()
