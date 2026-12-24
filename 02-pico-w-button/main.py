from machine import Pin

led = Pin(15, Pin.OUT)  # pin 20
# button: pin 21 to GND
button = Pin(16, Pin.IN, Pin.PULL_UP)

while True:
    if button.value() == 0:  # pressed
        led.on()
    else:
        led.off()
