from machine import Pin, PWM
from time import sleep

led = PWM(Pin(15))  # pin 20
led.freq(1000)  # 1000 times a second

while True:
    for duty in range(0, 65536, 256):
        led.duty_u16(duty)  # brighter
        sleep(0.005)
    for duty in range(65535, 0, -256):
        led.duty_u16(duty)  # dimmer
        sleep(0.005)
