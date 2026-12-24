# How a breadboard works

<!-- video -->**Video:** [English](https://youtube.com/shorts/BKpqxCGmVuU) or [Hindi](https://youtube.com/shorts/pl5sRlD6pfM)<!-- /video -->

**Rewire this circuit in your browser:** [the lesson with a 3D board](https://25sahilsingh.github.io/electronics/lessons/00-breadboard-basics/)

No Pico and no code. Two AA cells, one resistor and one LED.

## Which holes are joined
- Holes **a to e** of one row are joined by a metal strip inside.
- Holes **f to j** of that row are a second strip. The groove in the middle keeps them apart.
- The long **red (+)** and **blue (−)** lines at the edges run along the board. On some longer boards they are split in the middle.

So two parts are connected when their legs share a strip.

## Parts
| Part | Qty | Notes |
|---|---|---|
| Breadboard | 1 | 30 rows or more |
| Battery holder, 2 × AA, with wires | 1 | about 3 V |
| AA cells | 2 | put them in last |
| LED, 5 mm, red | 1 | long leg = plus |
| Resistor, 330 Ω | 1 | orange, orange, brown |
| Jumper wires, male to male | 2 | any colour |

## Wiring
| # | Part | From | To |
|---|---|---|---|
| 0 | Battery leads | red: left + line | black: left − line |
| 1 | Red wire | left + line | 10a |
| 2 | Resistor | 10b | 14b |
| 3 | LED | long leg (+) 14d | short leg (−) 15e |
| 4 | Black wire | 15a | left − line |

The path: plus → resistor → LED → minus. About 3.5 mA flows (an estimate).

## If the LED stays dark
1. Turn the LED around. It works one way only.
2. Check that both LED legs are **not** in the same row.
3. Check that the resistor and the long leg share row 14, and the short leg and the black wire share row 15.

Never join + straight to −, and never leave out the resistor.

Next: [Blink an LED with a Pico W](../01-pico-w-led-blink/)
