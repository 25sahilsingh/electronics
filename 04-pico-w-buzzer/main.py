from machine import Pin, PWM
from time import sleep

buzzer = PWM(Pin(15))  # pin 20
notes = [262, 294, 330, 349,
         392, 440, 494, 523]

for note in notes:
    buzzer.freq(note)  # pitch
    buzzer.duty_u16(32768)  # sound on
    sleep(0.3)
    buzzer.duty_u16(0)  # silent
    sleep(0.05)
