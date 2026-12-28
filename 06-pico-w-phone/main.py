import network, socket
from machine import ADC, Pin
from math import log

sensor = ADC(Pin(26))  # pin 31

def temperature():  # same sum as in project 5
    raw = max(1, min(65534, sensor.read_u16()))
    ohms = 10000 * (65535 / raw - 1)
    k = 1 / 298 + log(ohms / 10000) / 3950
    return round(1 / k - 273, 1)

head = "HTTP/1.0 200 OK\r\nContent-Type: text/html\r\n\r\n"
page = """<title>Pico W</title>
<meta name=viewport content="width=device-width">
<meta http-equiv=refresh content=1>
<body style="background:#0a1026;color:white;text-align:center;font-family:sans-serif">
<p style="font-size:8vw;color:lime;margin-top:44vh">Pico W live
<p style="font-size:24vw;margin:0">{} &deg;C"""

wifi = network.WLAN(network.AP_IF)
wifi.config(essid="PicoW", password="pico1234")
wifi.active(True)

server = socket.socket()
server.bind(("", 80))
server.listen(5)
Pin("LED", Pin.OUT).on()  # green light: ready
print("Open http://" + wifi.ifconfig()[0])

while True:
    phone, _ = server.accept()
    try:
        phone.settimeout(0.5)
        phone.recv(1024)
        answer = page.format(temperature())
        phone.sendall(head + answer)
    except OSError:
        pass  # the phone went away
    phone.close()
