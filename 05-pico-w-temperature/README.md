# 05 · Measure temperature with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtube.com/shorts/Mmy7CkWIM9A) or [Hindi](https://youtube.com/shorts/aYc634nXyY0)<!-- /video -->

**Interactive lesson:** [warm up this circuit in your browser and rewire it in 3D](https://25sahilsingh.github.io/electronics/lessons/05-pico-w-temperature/)

A small bead called a thermistor feels how warm it is, and the Pico prints the temperature once a second. Touch the bead and watch the number climb. This is the first project where a pin measures a voltage and not only on or off.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico, Pico 2 or Pico 2 W is wired the same way. |
| NTC thermistor, 10 kΩ | 1 | Often sold as MF52-103, with a beta value of 3950. It has no plus or minus side. |
| Resistor, 10 kΩ | 1 | Bands: brown, black, orange (with five bands: brown, black, black, red). Not the 330 Ω one from the earlier projects. |
| Breadboard | 1 | |
| Jumper wires, male to male | 3 | |
| Micro-USB cable | 1 | It must carry data, not only charge |

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you. Pins 21 to 40 go **up** the right side, so pin 40 is at the top right.

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **36** | **3V3(OUT)** | 3.3 V for the thermistor | Fifth from the top on the right |
| **31** | **GP26 / ADC0** | Measures the voltage | Tenth from the top on the right |
| **23** | **GND** | Ground | Third from the bottom on the right |

Only GP26, GP27 and GP28 can measure a voltage. The code uses the **GP number (26)**, not the physical pin number.

**Not pin 40.** It carries 5 V. The reading would be wrong, and when the bead gets hot the pin could get more than the 3.3 V it is made for.

## Wiring

Unplug the USB cable first.

```text
Pin 36 (3.3 V) ── red wire ── thermistor ──┬── 10 kΩ resistor ── black wire ── Pin 23 (GND)
                                           │
                                           └── yellow wire ── Pin 31 (GP26)
```

In the video the Pico sits at the top of the breadboard, so pin 40 is in row 1:

| Part | From | To |
|---|---|---|
| Red wire | 5j | 28j |
| Thermistor | 28g | 26g |
| Yellow wire | 26j | 10j |
| Resistor, 10 kΩ | 26i | 22i |
| Black wire | 22j | 18j |

Row 26 is the important one: the thermistor, the resistor and the yellow wire meet there.

## How it works

The thermistor and the resistor share the 3.3 V. The pin measures the voltage between them.

- The bead gets **warmer**: its resistance drops, so more voltage reaches the pin.
- The bead gets **colder**: its resistance rises, so less voltage reaches the pin.

| Bead | Thermistor | Voltage at the pin | `read_u16()` |
|---|---|---|---|
| 0 °C | about 33,600 Ω | 0.76 V | about 15,000 |
| 25 °C | 10,000 Ω | 1.65 V | about 32,800 |
| 35 °C | about 6,500 Ω | 2.00 V | about 39,700 |
| 50 °C | about 3,600 Ω | 2.43 V | about 48,200 |

ADC means analog to digital converter. It turns 0 to 3.3 V into a number from 0 to 65535.

## The code, line by line

- `ADC(Pin(26))` makes pin 31 a measuring pin.
- `sensor.read_u16()` reads the voltage as a number from 0 to 65535.
- `ohms = ...` works out the resistance of the thermistor from that number. 10000 is the other resistor.
- `k = ...` turns the resistance into a temperature in kelvin (as 1 divided by the temperature). 10000 is the thermistor's resistance at 25 °C, 298 is 25 °C in kelvin, and 3950 is the thermistor's beta value.
- `1 / k - 273` changes kelvin to °C, and `round(..., 1)` keeps one digit after the point.

If your thermistor has another beta value on its packet, for example 3435, write that number in the code.

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board).

1. Open [`main.py`](main.py) in Thonny and press **Run**. A new line appears in the Shell every second.
2. Hold the bead between two fingers. The number climbs towards the temperature of your skin, usually a little over 30 °C. One fingertip works too, only slower. A real bead needs a little longer than the one in the video.
3. Let go and it slowly falls back.

Expect it to be right to about 1 or 2 °C. The last digit jumps around a little, and that is normal.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. The temperature appears below the picture, once a second. Turn the knob to warm it up or cool it down.

The knob stands in for the thermistor and the resistor. Wokwi's own thermistor part has the two the other way round, so this code would show the wrong temperature with it. Do not turn the knob all the way to either end, or the code stops with an error, just like with a loose wire.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If it does not work

- **`ZeroDivisionError`, or far below zero:** no voltage reaches the pin. Check the red wire in 5j and 28j, and the thermistor in 28g and 26g.
- **`ValueError: math domain error`:** nothing pulls the pin down. Check the resistor in 26i and 22i, and the black wire in 22j and 18j.
- **The number jumps around or makes no sense:** the measuring pin hangs in the air. Check the yellow wire in 26j and 10j.
- **The number falls when you touch the bead:** the red and black wires are swapped.
- **Much too cold all the time:** you probably used the 330 Ω resistor. The 10 kΩ one is brown, black, orange.
- **Much too warm all the time:** the red wire is on pin 40 (5 V) and not on pin 36.
- **A few degrees off:** check the beta value of your thermistor and write it in the code.
- **Error on Run:** in the code use `26` (the GP number), not `31`.
