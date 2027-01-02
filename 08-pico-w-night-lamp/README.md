# 08 · Automatic night lamp with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtu.be/RCPdy-H6b50) or [Hindi](https://youtu.be/4Fn4fDzd0lk)<!-- /video -->
<!-- short -->**40-second version:** [English](https://youtube.com/shorts/FQbRol2D6D4) or [Hindi](https://youtube.com/shorts/iRaI_A8RgVs)<!-- /short -->

**Interactive lesson:** [cover the sensor in your browser and rewire the board in 3D](https://25sahilsingh.github.io/electronics/lessons/08-pico-w-night-lamp/)

A light sensor tells the Pico how bright the room is. When it gets dark, the Pico switches an LED lamp on. When it is bright again, the lamp goes off. In the short version a cat named Billu puts his paw on the sensor, and the lamp thinks it is night.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico, Pico 2 or Pico 2 W is wired the same way. |
| Light sensor (LDR) | 1 | Also called a photoresistor, often sold as GL5528. It has no plus or minus side. |
| LED, 5 mm | 1 | White or warm yellow looks best. Put it inside a paper moon or any small lampshade. |
| Resistor, 10 kΩ | 1 | Bands: brown, black, orange. It belongs to the sensor. |
| Resistor, 330 Ω | 1 | Bands: orange, orange, brown. It belongs to the LED. |
| Breadboard | 1 | |
| Jumper wires, male to male | 5 | |
| Micro-USB cable | 1 | It must carry data, not only charge |

**Use one small LED only.** The moon lamp in the short version is a lampshade with an LED inside. A Pico pin cannot power a real table lamp, a bulb or an LED strip, and **mains voltage must never go on a breadboard**.

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you. Pins 1 to 20 go down the left side, pins 21 to 40 go **up** the right side.

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **36** | **3V3(OUT)** | 3.3 V for the sensor | Fifth from the top on the right |
| **31** | **GP26 / ADC0** | Measures the light | Tenth from the top on the right |
| **23** | **GND** | Ground for the sensor | Third from the bottom on the right |
| **20** | **GP15** | Switches the LED | Last pin on the left side |
| **18** | **GND** | Ground for the LED | Two pins above pin 20 |

The code uses the **GP numbers (26 and 15)**, not the physical pin numbers. Only GP26, GP27 and GP28 can measure a voltage.

## Wiring

Unplug the USB cable first.

```text
Pin 36 (3.3 V) ── red wire ── light sensor ──┬── 10 kΩ resistor ── black wire ── Pin 23 (GND)
                                             │
                                             └── blue wire ── Pin 31 (GP26)

Pin 20 (GP15) ── yellow wire ── 330 Ω resistor ── LED long leg (+)
Pin 18 (GND)  ── black wire ───────────────────── LED short leg (−)
```

In the video the Pico sits at the top of the breadboard, so pin 1 and pin 40 are in row 1:

| Part | From | To |
|---|---|---|
| Red wire | 5j | 28j |
| Light sensor | 28g | 26g |
| Blue wire | 26j | 10j |
| Resistor, 10 kΩ | 26i | 22i |
| Black wire, sensor | 22j | 18j |
| Yellow wire | 20a | 23a |
| Resistor, 330 Ω | 23b | 27b |
| LED | long leg (+) 27d | short leg (−) 28d |
| Black wire, LED | 28a | 18a |

Row 26 on the right is the important one: the sensor, the 10 kΩ resistor and the blue wire meet there.

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board).

1. Open [`main.py`](main.py) in Thonny and press **Run**. The Shell shows a new number five times a second.
2. Cover the sensor with your hand. The number falls and the LED comes on.
3. Take your hand away. The number climbs and the LED goes off.
4. Save the file on the Pico as `main.py`. Now it also works from a phone charger, without the computer.

Keep the LED out of sight of the sensor. If the sensor sees its own lamp, it may think the day has started.

## Set it for your room

Every room and every sensor is a little different. Look at the numbers in the Shell:

1. Write down the number in normal daylight, for example 50000.
2. Write down the number when it is dark enough for a lamp, for example 12000.
3. Put the first limit (`20000`) a little above the dark number, and the second one (`30000`) well below the bright one.

## How it works

The sensor is a resistor that changes with light. In bright light it lets a lot of current through, in the dark very little. Together with the 10 kΩ resistor it shares the 3.3 V, and the pin measures the voltage between them.

| Light | Sensor, roughly | Voltage at the pin | `read_u16()` | Lamp |
|---|---|---|---|---|
| Sunny room | 1,500 Ω | 2.9 V | about 57,000 | off |
| Evening | 40,000 Ω | 0.7 V | about 13,100 | **on** |
| Under a paw | 200,000 Ω | 0.2 V | about 3,100 | **on** |

## The code, line by line

- `ADC(Pin(26))` makes pin 31 a measuring pin. `Pin(15, Pin.OUT)` makes pin 20 a switch for the LED.
- `sensor.read_u16()` gives a number from 0 (dark) to 65535 (bright).
- `if light < 20000: lamp.on()` switches the lamp on when it is dark.
- `elif light > 30000: lamp.off()` switches it off when it is clearly bright.
- **Between 20000 and 30000 nothing changes.** With only one limit the lamp would flicker at dusk, when the number jumps a little above and below it.
- `sleep(0.2)` waits a fifth of a second before the next look.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. The number appears below the picture. Turn the knob down and the LED comes on, turn it up and the LED goes off. The knob stands in for the light sensor and the 10 kΩ resistor.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If it does not work

- **The lamp is always on:** look at the number. Close to 0 means no voltage reaches the pin: check the red wire in 5j and 28j and the sensor in 28g and 26g. If the number is fine but never above 30000, your room is darker than mine: lower both limits.
- **The lamp never comes on:** cover the sensor. If the number falls below 20000 and the LED stays dark, turn the LED around: the long leg goes in 27d. Then check 20a and 18a.
- **The number stays near 65535:** nothing pulls the pin down. Check the 10 kΩ resistor in 26i and 22i and the black wire in 22j and 18j.
- **It works the wrong way round:** the red wire and the black wire of the sensor are swapped.
- **The lamp flickers in the evening:** the sensor sees the LED. Turn it away or put the lamp further off.
- **Error on Run:** in the code use `26` and `15` (the GP numbers), not `31` and `20`.
