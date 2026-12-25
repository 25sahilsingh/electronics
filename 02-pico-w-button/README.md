# 02 · Push button and LED with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtube.com/shorts/Ea7tJPx4cxw) or [Hindi](https://youtube.com/shorts/yFPgdXtY-t0)<!-- /video -->

**Interactive lesson:** [build it step by step in 3D, then press and rewire it](https://25sahilsingh.github.io/electronics/lessons/02-pico-w-button/)

Hold the button and the LED is on. Let go and it is off. The Pico reads something from the outside world for the first time.

The LED half is the same as in [project 01](../01-pico-w-led-blink/). If you still have that board, you only add the button and two wires.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico, Pico 2 or Pico 2 W is wired the same way. |
| Push button, 6 × 6 mm, four legs | 1 | Also called a tactile switch |
| LED, 5 mm | 1 | Any colour. Red is used in the video. |
| Resistor, 330 Ω | 1 | For the LED. Bands: orange, orange, brown |
| Breadboard | 1 | |
| Jumper wires, male to male | 4 | |
| Micro-USB cable | 1 | It must carry data, not only charge |

The button needs no resistor of its own. The Pico has one inside, and the code turns it on.

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you.

- **Left side:** pins 1 to 20, counted from top to bottom.
- **Right side:** pins 21 to 40, counted from **bottom to top**.

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **20** | **GP15** | LED signal | Last pin on the left side |
| **18** | **GND** | Ground for the LED | Two pins above pin 20 |
| **21** | **GP16** | Button signal | Last pin on the right side, opposite pin 20 |
| **23** | **GND** | Ground for the button | Two pins above pin 21 |

The code uses the **GP numbers (15 and 16)**, not the physical pin numbers.

## How the button is joined inside

The four legs are really two pairs. Legs that **face each other** across the body are always joined. Pressing joins one pair to the other.

```text
22e ──┬── 22f     always joined
      │
      / press
      │
24e ──┴── 24f     always joined
```

So the button sits across the gap in the middle of the breadboard, and the two wires go to **different rows**.

## Wiring

Unplug the USB cable first.

```text
Pin 20 (GP15) ── yellow wire ── 330 Ω resistor ── LED long leg (+)
Pin 18 (GND)  ── black wire ───────────────────── LED short leg (−)

Pin 21 (GP16) ── green wire ── button, upper legs
Pin 23 (GND)  ── black wire ── button, lower legs
```

In the video the Pico sits at the top of the breadboard, so pin 1 is in row 1. Pin 21 is then in row 20 and pin 23 in row 18, both on the right:

| Part | From | To |
|---|---|---|
| Yellow wire | 20a | 23a |
| Resistor | 23b | 27b |
| LED | long leg (+) 27d | short leg (−) 28e |
| Black wire | 28a | 18a |
| Push button | 22e and 22f | 24e and 24f |
| Green wire | 20j | 22j |
| Second black wire | 24j | 18j |

## Why pressed means 0

`Pin.PULL_UP` connects GP16 to 3.3 V through a weak resistor inside the chip, about 50 to 80 kΩ. So the pin reads **1** while nobody presses. Pressing joins the pin straight to ground, and ground wins: the pin reads **0**.

Without the pull-up the pin would float and read 0 or 1 at random.

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board).

1. Open [`main.py`](main.py) in Thonny and press **Run**.
2. Press the button.
3. To make it start by itself on power-up, save it to the Pico as `main.py`.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. Hold the button in the picture down with the mouse and watch the LED.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If it does not work

- **The LED is always on:** both wires are in the same row of the button, or the button is turned by 90 degrees. Turn it a quarter turn, or check rows 22 and 24.
- **The LED never lights:** check the green wire (20j to 22j) and the second black wire (24j to 18j). Then turn the LED around.
- **It flickers on its own:** `Pin.PULL_UP` is missing in the code.
- **Error on Run:** in the code use `15` and `16` (GP numbers), not `20` and `21`.
