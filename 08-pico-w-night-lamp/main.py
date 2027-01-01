from machine import ADC, Pin
from time import sleep

sensor = ADC(Pin(26))  # pin 31
lamp = Pin(15, Pin.OUT)  # pin 20

while True:
    light = sensor.read_u16()  # 0 dark, 65535 bright
    print(light)
    if light < 20000:
        lamp.on()
    elif light > 30000:
        lamp.off()
    sleep(0.2)
