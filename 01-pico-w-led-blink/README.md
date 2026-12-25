# 01 · Blink an LED with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtube.com/shorts/9TBXyYAHvQk) or [Hindi](https://youtube.com/shorts/wjhmy2IAG44)<!-- /video -->

**Interactive lesson:** [build it step by step in 3D, then rewire it](https://25sahilsingh.github.io/electronics/lessons/01-pico-w-led-blink/)

The LED turns on for 1 second, then off for 1 second, forever.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico, Pico 2 or Pico 2 W is wired the same way. |
| LED, 5 mm | 1 | Any colour. Red is used in the video. |
| Resistor, 330 Ω | 1 | Bands: orange, orange, brown (the last band, often gold, is the tolerance) |
| Breadboard | 1 | |
| Jumper wires, male to male | 2 | |
| Micro-USB cable | 1 | It must carry data, not only charge |

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you.

- **Left side:** pins 1 to 20, counted from top to bottom.
- **Right side:** pins 21 to 40, counted from **bottom to top**.

You need two pins, both near the bottom of the left side:

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **20** | **GP15** | LED signal | Last pin on the left side |
| **18** | **GND** | Ground | Two pins above pin 20. Ground pads have a square end, the others are rounded. |

The code uses the **GP number (15)**, not the physical pin number (20).

> **Careful:** pin 40 (VBUS) carries 5 V from USB. The GPIO pins work at 3.3 V, so never connect pin 40 to a GPIO pin.

## Wiring

Unplug the USB cable first.

```text
Pin 20 (GP15) ── wire 1 ── 330 Ω resistor ── LED long leg (+)
Pin 18 (GND)  ── wire 2 ──────────────────── LED short leg (−)
```

In the video the Pico sits at the top of the breadboard, so pin 1 is in row 1:

| From | To |
|---|---|
| Wire 1 | row 20, column a → row 23, column a |
| Resistor | row 23, column b → row 27, column b |
| LED long leg (+) | row 27, column d |
| LED short leg (−) | row 28, column e |
| Wire 2 | row 28, column a → row 18, column a |

The resistor limits the current to about 4 mA, which keeps the LED and the pin safe.

## First-time setup (once per board)

1. Download the **Pico W** MicroPython `.uf2` file from the [official MicroPython page](https://www.raspberrypi.com/documentation/microcontrollers/micropython.html). Pick the file that matches your exact board.
2. Hold the white **BOOTSEL** button while you plug the board into your computer.
3. A drive named **RPI-RP2** appears (**RP2350** on Pico 2 boards). Drag the `.uf2` file onto it. The board restarts by itself.
4. Install [Thonny](https://thonny.org), then choose **MicroPython (Raspberry Pi Pico)** as the interpreter in the bottom-right corner.

## Run it

1. Open [`main.py`](main.py) in Thonny and press **Run**.
2. To make it start by itself on power-up, save it to the Pico as `main.py`.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. The LED blinks once every two seconds.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If the LED does not blink

- Turn the LED around. It only works one way.
- Check that you counted from the USB end, on the left side.
- Check that the resistor and the LED's long leg share the same breadboard row.
- In the code, use `15` (GP number), not `20` (physical pin).
