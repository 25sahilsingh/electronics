# 03 · Fade an LED with PWM on the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtube.com/shorts/VzIHeW11i9M) or [Hindi](https://youtube.com/shorts/e4ZdJnCohOU)<!-- /video -->

**Interactive lesson:** [run it in 3D and change the brightness yourself](https://25sahilsingh.github.io/electronics/lessons/03-pico-w-led-fade/)

The LED glows slowly to full and fades slowly back to dark, again and again. The wiring is exactly the one from [project 01](../01-pico-w-led-blink/). Only the code is new.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico, Pico 2 or Pico 2 W is wired the same way. |
| LED, 5 mm | 1 | Any single colour. Red is used in the video. |
| Resistor, 330 Ω | 1 | Bands: orange, orange, brown |
| Breadboard | 1 | |
| Jumper wires, male to male | 2 | |
| Micro-USB cable | 1 | It must carry data, not only charge |

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you. Pins 1 to 20 go down the left side.

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **20** | **GP15** | LED signal | Last pin on the left side |
| **18** | **GND** | Ground | Two pins above pin 20 |

The code uses the **GP number (15)**, not the physical pin number.

## Wiring

Unplug the USB cable first.

```text
Pin 20 (GP15) ── yellow wire ── 330 Ω resistor ── LED long leg (+)
Pin 18 (GND)  ── black wire ───────────────────── LED short leg (−)
```

In the video the Pico sits at the top of the breadboard, so pin 1 is in row 1:

| Part | From | To |
|---|---|---|
| Yellow wire | 20a | 23a |
| Resistor | 23b | 27b |
| LED | long leg (+) 27d | short leg (−) 28e |
| Black wire | 28a | 18a |

## How PWM works

A pin is only ever on (3.3 V) or off (0 V). There is no setting in between. So the Pico switches it on and off **1000 times a second**. Your eye cannot follow that and sees the average.

| On | Off | You see |
|---|---|---|
| 10% of the time | 90% | a dim LED |
| 50% | 50% | half the light |
| 90% | 10% | a bright LED |

This is **pulse width modulation**, PWM for short. The share of time the pin is on is called the **duty cycle**. In MicroPython it is a number from 0 (always off) to 65535 (always on).

## The code, line by line

- `PWM(Pin(15))` lets the chip do the switching. Your code only sets the numbers.
- `led.freq(1000)` sets 1000 on-off cycles per second.
- `range(0, 65536, 256)` counts up in 256 steps. With 5 ms per step that takes about 1.3 seconds.
- `range(65535, 0, -256)` counts back down the same way.

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board).

1. Open [`main.py`](main.py) in Thonny and press **Run**.
2. To make it start by itself on power-up, save it to the Pico as `main.py`.

Then try your own numbers: a longer `sleep` for a slower fade, or `led.freq(20)` to see the flicker that is hidden inside the fade. Very low values such as 5 give the error `freq too small`, because the chip cannot count that slowly.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. The LED glows slowly and fades slowly.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If it does not work

- **The LED stays dark:** turn it around. The long leg goes to the resistor.
- **It only blinks, it never fades:** the program from project 01 is still running. Press Stop, then run this file.
- **It flickers:** the frequency is too low. Set it back to 1000.
- **It is bright most of the time:** that is your eye. It notices small changes in the dark much better than in bright light.
- **Error on Run:** in the code use `15` (the GP number), not `20`.
