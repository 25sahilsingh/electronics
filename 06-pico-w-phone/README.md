# 06 · Temperature on your phone with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtu.be/cK5AtBHFuCQ) or [Hindi](https://youtu.be/SUG_7T-hva4)<!-- /video -->
<!-- short -->**93-second version:** [English](https://youtube.com/shorts/d9O_LtSVHLM) or [Hindi](https://youtube.com/shorts/d3WXm7SokCE)<!-- /short -->

**Interactive lesson:** [warm up the bead in your browser and rewire the board in 3D](https://25sahilsingh.github.io/electronics/lessons/06-pico-w-phone/)

The Pico W makes its own Wi-Fi. Your phone joins it, opens a small page and shows the temperature, new every second. No router, no internet, no app.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico 2 W works too. **A Pico without the W has no Wi-Fi.** |
| NTC thermistor, 10 kΩ | 1 | Often sold as MF52-103, with a beta value of 3950. It has no plus or minus side. |
| Resistor, 10 kΩ | 1 | Bands: brown, black, orange (with five bands: brown, black, black, red). |
| Breadboard | 1 | |
| Jumper wires, male to male | 3 | |
| Micro-USB cable | 1 | It must carry data, not only charge |
| Phone | 1 | Any phone with a browser |
| Power bank or USB charger | 1 | Only if you want to run it without the computer |

## Wiring

It is exactly the wiring of [project 05](../05-pico-w-temperature/). If that board is still together, you do not have to change anything.

Unplug the USB cable first. Hold the board with the **USB port at the top**.

```text
Pin 36 (3.3 V) ── red wire ── thermistor ──┬── 10 kΩ resistor ── black wire ── Pin 23 (GND)
                                           │
                                           └── yellow wire ── Pin 31 (GP26)
```

In the video the Pico sits at the top of the breadboard, so pin 40 is in row 1:

| Part | From | To |
|---|---|---|
| Red wire | 5j (pin 36, fifth from the top on the right) | 28j |
| Thermistor | 28g | 26g |
| Yellow wire | 26j | 10j (pin 31, tenth from the top) |
| Resistor, 10 kΩ | 26i | 22i |
| Black wire | 22j | 18j (pin 23, third from the bottom) |

**Not pin 40.** It carries 5 V, and the measuring pin is made for 3.3 V.

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board). Use the file for the **Pico W**.

1. Open [`main.py`](main.py) in Thonny. Choose **File → Save as → Raspberry Pi Pico** and save it with the name `main.py`.
2. Press **Run**. The green light on the Pico comes on, and the Shell says `Open http://192.168.4.1`.
3. On your phone, open the Wi-Fi list, choose **PicoW** and type the password `pico1234`.
4. The phone warns that there is no internet. That is right. **Stay connected.** Android asks you, an iPhone only shows a note under the name. Turn off mobile data too.
5. Open the browser and type `http://192.168.4.1`. The temperature appears and changes every second. Touch the bead and watch. A real bead needs a little longer than the one in the video, and the last digit jumps around a little. That is normal.
6. Now unplug the computer and use a power bank or a phone charger. Because the file is called `main.py`, it starts by itself. When the green light is on, join the Wi-Fi again.

Change the name and the password in the code to your own. The password needs **at least 8 characters**. Anyone who knows it and is close enough can read the page.

## How it works

1. `AP_IF` means access point: the Pico makes a network, like the hotspot of a phone.
2. Your phone joins and asks for the page at 192.168.4.1. That is the Pico's own address in this network.
3. The Pico measures, writes the number into the page and sends it.
4. The page contains `refresh content=1`, so the browser asks again every second.

A machine that answers a browser with pages is called a **web server**. This is one, in 40 lines.

## The code, step by step

- `temperature()` is the sum from project 05, packed into a function. `max` and `min` keep a loose wire from stopping the program.
- `head` is how every answer to a browser starts: found it, a web page follows.
- `page` is the page itself. `{}` is the gap for the number.
- `wifi.config(...)` sets the name and the password, `wifi.active(True)` switches the Wi-Fi on.
- `server.bind(("", 80))` listens on port 80, where browsers knock.
- `Pin("LED", Pin.OUT).on()` switches on the green light on the board: ready.
- `server.accept()` waits until a phone asks.
- `phone.settimeout(0.5)`: browsers sometimes connect and then say nothing. After half a second the Pico moves on.

## Try it without any parts

The [interactive lesson](https://25sahilsingh.github.io/electronics/lessons/06-pico-w-phone/) shows the page on a phone while you warm up the bead.

You can also start the real code in [Wokwi](https://wokwi.com), a free simulator: open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w), replace `diagram.json` and `main.py` with the two files of this folder and press play. It prints `Open http://192.168.4.1`. That is as far as it goes, because your phone cannot join a simulated Wi-Fi.

## If it does not work

- **PicoW is not in the Wi-Fi list:** is the green light on? If not, the code is not running. Save it on the Pico with the name `main.py`. After changing the name or the password, unplug the Pico and plug it in again.
- **The page does not open:** turn off mobile data, because many phones avoid a Wi-Fi without internet. Type `http://192.168.4.1` with http, not https.
- **The number has stopped:** reload the page. If one request gets lost, the page cannot ask again by itself.
- **The phone leaves the Wi-Fi by itself:** choose to stay connected when it says that there is no internet.
- **`ImportError: no module named 'network'`:** the board has the MicroPython file for the Pico without W.
- **`OSError: EADDRINUSE`:** the old program still holds the address. Unplug the Pico and plug it in again.
- **It stops after some seconds on a power bank:** many power banks switch off when so little current flows. Try another one, or a phone charger.
- **Far below zero:** check the red wire in 5j and 28j, and the thermistor in 28g and 26g.
- **Far too high:** check the resistor in 26i and 22i, and the black wire in 22j and 18j.
- **The number jumps around:** check the yellow wire in 26j and 10j.
