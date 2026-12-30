import network, socket
from machine import Pin

led = Pin(15, Pin.OUT)  # pin 20
led.off()

head = "HTTP/1.0 200 OK\r\nContent-Type: text/html\r\n\r\n"
page = """<title>Pico W</title>
<meta name=viewport content="width=device-width">
<body style="background:#0a1026;text-align:center;font-family:sans-serif">
<a href="/{0}" style="display:block;margin:35vh 10vw;padding:12vw 0;border-radius:8vw;
background:gold;color:black;font-size:12vw;text-decoration:none">LIGHT {0}</a>"""

wifi = network.WLAN(network.AP_IF)
wifi.config(essid="PicoW", password="pico1234")
wifi.active(True)

server = socket.socket()
server.bind(("", 80))
server.listen(5)
print("Open http://" + wifi.ifconfig()[0])

while True:
    phone, _ = server.accept()
    try:
        phone.settimeout(0.5)
        msg = phone.recv(1024)
        if b"GET /on" in msg: led.on()
        if b"GET /off" in msg: led.off()
        phone.sendall(head + page.format("off" if led.value() else "on"))
    except OSError:
        pass  # the phone went away
    phone.close()
