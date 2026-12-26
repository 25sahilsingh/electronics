# 04 · Play notes on a buzzer with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtube.com/shorts/6Keg3ornkwI) or [Hindi](https://youtube.com/shorts/CzRUaZsucwc)<!-- /video -->

**Interactive lesson:** [play this buzzer in your browser and rewire it in 3D](https://25sahilsingh.github.io/electronics/lessons/04-pico-w-buzzer/)

The Pico plays do re mi (sa re ga ma) on a small buzzer. The wiring is almost the one from [project 03](../03-pico-w-led-fade/): the buzzer takes the place of the LED.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico, Pico 2 or Pico 2 W is wired the same way. |
| **Passive** buzzer, 12 mm | 1 | An active buzzer can only beep, see below |
| Resistor, 330 Ω | 1 | Bands: orange, orange, brown. It protects the pin. |
| Breadboard | 1 | |
| Jumper wires, male to male | 2 | |
| Micro-USB cable | 1 | It must carry data, not only charge |

## Passive or active?

| | Passive | Active |
|---|---|---|
| What it does | Plays any note you ask for | Makes one fixed beep |
| Why | Only a plate that moves with the signal | Has its own circuit inside |
| Test: 3.3 V through the resistor | One click | It beeps |

They look alike, so read the label in the shop or do the test.

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you. Pins 1 to 20 go down the left side.

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **20** | **GP15** | Buzzer signal | Last pin on the left side |
| **18** | **GND** | Ground | Two pins above pin 20 |

The code uses the **GP number (15)**, not the physical pin number.

## Wiring

Unplug the USB cable first.

```text
Pin 20 (GP15) ── yellow wire ── 330 Ω resistor ── buzzer leg with the + mark
Pin 18 (GND)  ── black wire ───────────────────── the other buzzer leg
```

In the video the Pico sits at the top of the breadboard, so pin 1 is in row 1:

| Part | From | To |
|---|---|---|
| Yellow wire | 20a | 23a |
| Resistor | 23b | 27b |
| Buzzer | plus leg 27d | other leg 30d |
| Black wire | 30a | 18a |

The legs of a 12 mm buzzer are usually three rows apart. If yours are two rows apart, put the other leg in 29d and start the black wire in 29a.

**Keep the resistor.** Many small buzzers are a coil of only about 16 Ω. Straight on the pin they would ask for much more than the roughly 12 mA a Pico pin is made for. With 330 Ω it stays under 10 mA.

## How it makes sound

Inside is a thin plate. The pin goes on and the plate bends, the pin goes off and it springs back. Each move is a tiny tick. Do that hundreds of times a second and the ticks become a note.

How many times a second is the **frequency**, in hertz (Hz). A bigger number is a higher note.

| Do / Sa | Re / Re | Mi / Ga | Fa / Ma | Sol / Pa | La / Dha | Ti / Ni | Do / Sa |
|---|---|---|---|---|---|---|---|
| 262 | 294 | 330 | 349 | 392 | 440 | 494 | 523 |

In project 03 the frequency stayed the same and the on-time changed. Here it is the other way round.

## The code, line by line

- `PWM(Pin(15))` lets the chip do the switching.
- `notes = [...]` is a list of eight frequencies.
- `for note in notes:` takes them one after the other.
- `buzzer.freq(note)` sets the pitch.
- `buzzer.duty_u16(32768)` keeps the pin on for half of each cycle. That is the sound.
- `buzzer.duty_u16(0)` never switches it on. That is the silence between two notes.

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board).

1. Open [`main.py`](main.py) in Thonny and press **Run**. It plays once. Press Run again to hear it again.
2. To make it play on power-up, save it to the Pico as `main.py`.

Then change the list. `[330, 294, 262, 294, 330, 330, 330]` is the start of a song you know.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. The notes come out of your computer's speakers.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If it does not work

- **Only one tone, whatever the number:** it is an active buzzer. You need a passive one.
- **Nothing at all:** the resistor and the plus leg must share row 27, the other leg and the black wire row 30.
- **Very quiet:** peel off the sticker if there is one on top. Small buzzers are also much louder at 2000 to 3000 Hz.
- **It never stops:** the program was interrupted during a note. Press Stop in Thonny, or run it again.
- **Error on Run:** in the code use `15` (the GP number), not `20`.
