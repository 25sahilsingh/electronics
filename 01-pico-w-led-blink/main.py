from machine import Pin
from time import sleep

led = Pin(15, Pin.OUT)  # pin 20

while True:
    led.on()
    sleep(1)
    led.off()
    sleep(1)
