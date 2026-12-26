from machine import ADC, Pin
from math import log
from time import sleep

sensor = ADC(Pin(26))  # pin 31

while True:
    raw = sensor.read_u16()  # 0 to 65535
    ohms = 10000 * (65535 / raw - 1)
    k = 1 / 298 + log(ohms / 10000) / 3950
    print(round(1 / k - 273, 1), "C")
    sleep(1)
