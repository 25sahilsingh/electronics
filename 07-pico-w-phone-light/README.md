# 07 · Switch a light from your phone with the Raspberry Pi Pico W

<!-- video -->**Video:** [English](https://youtu.be/U7DBeVew8AM) or [Hindi](https://youtu.be/ub_wfKfuvk8)<!-- /video -->
<!-- short -->**40-second version:** [English](https://youtube.com/shorts/NT3jl9AvXSI) or [Hindi](https://youtube.com/shorts/Ak6sG72O91c)<!-- /short -->

**Interactive lesson:** [tap the button in your browser and rewire the board in 3D](https://25sahilsingh.github.io/electronics/lessons/07-pico-w-phone-light/)

You tap a button on your phone and a real LED goes on. The Pico W makes its own Wi-Fi and sends the page with the button. No router, no internet, no app.

## Parts

| Part | Qty | Note |
|---|---|---|
| Raspberry Pi Pico W | 1 | With header pins soldered on. A Pico 2 W works too. **A Pico without the W has no Wi-Fi.** |
| LED, 5 mm | 1 | Any single colour. Red is used in the video. |
| Resistor, 330 Ω | 1 | Bands: orange, orange, brown |
| Breadboard | 1 | |
| Jumper wires, male to male | 2 | |
| Micro-USB cable | 1 | It must carry data, not only charge |
| Phone | 1 | Any phone with a browser |
| Power bank or USB charger | 1 | Only if you want to run it without the computer |

## Find the right pin

Hold the board with the **USB port at the top** and the chip facing you. Pins 1 to 20 go down the left side.

| Physical pin | Name | Used for | How to spot it |
|---|---|---|---|
| **20** | **GP15** | LED signal | Last pin on the left side |
| **18** | **GND** | Ground | Two pins above pin 20 |

The code uses the **GP number (15)**, not the physical pin number.

## Wiring

It is the wiring of [project 01](../01-pico-w-led-blink/) and [project 03](../03-pico-w-led-fade/). If that board is still together, you do not have to change anything.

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

## Run it

If the board does not have MicroPython yet, follow the [first-time setup in project 01](../01-pico-w-led-blink/#first-time-setup-once-per-board). Use the file for the **Pico W**.

1. Open [`main.py`](main.py) in Thonny. Choose **File → Save as → Raspberry Pi Pico** and save it with the name `main.py`.
2. Press **Run**. The Shell says `Open http://192.168.4.1`.
3. On your phone, open the Wi-Fi list, choose **PicoW** and type the password `pico1234`.
4. The phone warns that there is no internet. That is right. **Stay connected.** Turn off mobile data too.
5. Open the browser and type `http://192.168.4.1`. Tap **LIGHT on**. The LED glows, and the button now says **LIGHT off**.
6. Now unplug the computer and use a power bank or a phone charger. Because the file is called `main.py`, it starts by itself. Join the Wi-Fi again.

Change the name and the password in the code to your own. The password needs **at least 8 characters**. Anyone who knows it and is close enough can switch your light.

## How it works

1. The Pico makes a Wi-Fi and waits. This is the web server from [project 06](../06-pico-w-phone/).
2. Your phone asks for the page. The Pico sends one with a button that is really a link to `/on`.
3. You tap it. The phone sends a short message that starts with `GET /on`.
4. The Pico finds these words in the message and switches pin 20 on. Current flows through the resistor and the LED to ground.
5. It sends the page again, now with a link to `/off`.

## The code, step by step

- `page` is the page itself. `{0}` is a gap that appears twice: in the link and in the word on the button.
- `wifi.config(...)` sets the name and the password, `wifi.active(True)` switches the Wi-Fi on.
- `server.accept()` waits until a phone asks.
- `phone.settimeout(0.5)`: browsers sometimes connect and then say nothing. After half a second the Pico moves on.
- `msg = phone.recv(1024)` is the message from the phone. It arrives as bytes, so the code looks for `b"GET /on"` with a `b`.
- `"off" if led.value() else "on"`: when the light is on, the button should say off.

A simple link is the shortest way to do this. It has one weak spot: opening the address `192.168.4.1/on` does the same as a tap, even if the browser fills it in by itself. That is fine for an LED. Do not switch anything dangerous this way, and **never connect mains voltage to a breadboard**.

## Try it without any parts

You can run this project in [Wokwi](https://wokwi.com), a free simulator in your browser. No account needed.

1. Open a [new Pico W project](https://wokwi.com/projects/new/micropython-pi-pico-w).
2. Click the `diagram.json` tab, delete everything in it and paste this folder's [`diagram.json`](diagram.json).
3. Click the `main.py` tab and do the same with [`main.py`](main.py).
4. Press the green play button. It prints `Open http://192.168.4.1`. That is as far as it goes, because your phone cannot join a simulated Wi-Fi.

In the picture the Pico sits above the breadboard, not on it. Every pin is wired to the row it would sit in, so the connections are the same as in the wiring table. The simulator cannot show a loose wire or a bad solder joint.

## If it does not work

- **PicoW is not in the Wi-Fi list:** the code is not running. Save it on the Pico with the name `main.py`. After changing the name or the password, unplug the Pico and plug it in again.
- **The page does not open:** turn off mobile data, because many phones avoid a Wi-Fi without internet. Type `http://192.168.4.1` with http, not https.
- **The button changes but the LED stays dark:** turn the LED around. The long leg goes in 27d, on the side of the resistor. Then check 20a and 18a.
- **The light comes on when you only open the page:** the browser has filled in the last address, `192.168.4.1/on`. Type it without `/on`.
- **The button shows the wrong word:** a second phone has switched the light, or you went back a page. Reload `http://192.168.4.1`.
- **`ImportError: no module named 'network'`:** the board has the MicroPython file for the Pico without W.
- **`OSError: EADDRINUSE`:** the old program still holds the address. Unplug the Pico and plug it in again.
- **It stops after some seconds on a power bank:** many power banks switch off when so little current flows. Try another one, or a phone charger.
