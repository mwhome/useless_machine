input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    dfplayermini.playFile(randint(1, 8), dfplayermini.isRepeat.No)
})
function v2 (num: number) {
    pins.analogWritePin(AnalogPin.P16, num)
    pins.digitalWritePin(DigitalPin.P14, 0)
    pins.digitalWritePin(DigitalPin.P15, 1)
}
states.setEnterHandler("Bewegung9", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
states.setEnterHandler("Mode3", function () {
    dfplayermini.playFile(randint(0, 8), dfplayermini.isRepeat.No)
    basic.pause(5000)
    states.setState("Mode1")
})
states.setEnterHandler("Bewegung10", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
function links_rechts () {
    v1(p1)
    r2(p2)
    basic.pause(1000)
    r1(p1)
    v2(p2)
    basic.pause(1000)
    Stopp(1)
}
states.setEnterHandler("Bewegung4", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
states.setEnterHandler("Bewegung8", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
states.setEnterHandler("Bewegung5", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
states.setEnterHandler("Bewegung2", function () {
    OLED.writeStringNewLine("links_rechts")
    for (let index = 0; index < 1; index++) {
        links_rechts()
    }
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
})
states.setEnterHandler("Mode0", function () {
	
})
function rechts_links () {
    r1(p1)
    v2(p2)
    basic.pause(1000)
    v1(p1)
    r2(p2)
    basic.pause(1000)
    Stopp(1)
}
states.setEnterHandler("Mode1", function () {
    pins.servoWritePin(AnalogPin.P4, Deckel_auf)
    basic.pause(500)
    Finger()
    pins.servoWritePin(AnalogPin.P4, Deckel_zu)
    basic.pause(500)
})
function Stopp (num: number) {
    pins.analogWritePin(AnalogPin.P8, 0)
    pins.digitalWritePin(DigitalPin.P13, 0)
    pins.digitalWritePin(DigitalPin.P12, 0)
    pins.analogWritePin(AnalogPin.P16, 0)
    pins.digitalWritePin(DigitalPin.P14, 0)
    pins.digitalWritePin(DigitalPin.P15, 0)
}
states.setEnterHandler("Bewegung1", function () {
    OLED.writeStringNewLine("vor_zrueck")
    for (let index = 0; index < 1; index++) {
        vor_zurueck()
    }
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
})
states.setEnterHandler("Mode2", function () {
    pins.servoWritePin(AnalogPin.P4, Deckel_auf)
    basic.pause(500)
    Flagge()
    Flagge()
    Finger()
    pins.servoWritePin(AnalogPin.P4, Deckel_zu)
    basic.pause(500)
})
function r1 (num: number) {
    pins.analogWritePin(AnalogPin.P8, num)
    pins.digitalWritePin(DigitalPin.P13, 1)
    pins.digitalWritePin(DigitalPin.P12, 0)
}
function v1 (num: number) {
    pins.analogWritePin(AnalogPin.P8, num)
    pins.digitalWritePin(DigitalPin.P13, 0)
    pins.digitalWritePin(DigitalPin.P12, 1)
}
states.setEnterHandler("Bewegung3", function () {
    for (let index = 0; index < 1; index++) {
        rechts_links()
    }
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("rechts_links")
})
function Finger () {
    pins.servoWritePin(AnalogPin.P3, Finger__oben)
    basic.pause(700)
    pins.servoWritePin(AnalogPin.P3, Finger_zu)
    basic.pause(500)
}
function r2 (num: number) {
    pins.analogWritePin(AnalogPin.P16, num)
    pins.digitalWritePin(DigitalPin.P14, 1)
    pins.digitalWritePin(DigitalPin.P15, 0)
}
function vor_zurueck () {
    v1(p1)
    v2(p2)
    basic.pause(500)
    r1(p1)
    r2(p2)
    basic.pause(500)
    Stopp(1)
}
states.setEnterHandler("Bewegung6", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
function Flagge () {
    pins.servoWritePin(AnalogPin.P6, Flagge_oben)
    basic.pause(500)
    pins.servoWritePin(AnalogPin.P6, Flagge_unten)
    basic.pause(500)
}
states.setEnterHandler("Bewegung7", function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeStringNewLine("nichts_tun")
})
let Helligkeit = 0
let Flagge_oben = 0
let Flagge_unten = 0
let Deckel_zu = 0
let Deckel_auf = 0
let Finger__oben = 0
let Finger_zu = 0
let lux = 0
let p2 = 0
let p1 = 0
let Modes = 3
led.enable(false)
p1 = 1023
p2 = 1023
lux = pins.analogReadPin(AnalogReadWritePin.P10)
Finger_zu = 130
Finger__oben = 0
let Finger_halb = 70
Deckel_auf = 0
Deckel_zu = 180
let Deckel_halb = 90
Flagge_unten = 0
Flagge_oben = 120
pins.digitalWritePin(DigitalPin.P2, 0)
dfplayermini.connect(SerialPin.P0, SerialPin.P1)
dfplayermini.setVolume(30)
dfplayermini.setEQ(dfplayermini.EQ.Rock)
OLED.init(128, 64)
OLED.writeStringNewLine("uselessMachine")
pins.servoWritePin(AnalogPin.P6, Flagge_unten)
basic.pause(1000)
pins.servoWritePin(AnalogPin.P3, Finger_zu)
basic.pause(500)
pins.servoWritePin(AnalogPin.P4, Deckel_auf)
basic.pause(5000)
pins.servoWritePin(AnalogPin.P4, Deckel_zu)
basic.forever(function () {
    OLED.clear()
    Helligkeit = lux - pins.analogReadPin(AnalogReadWritePin.P10)
    OLED.writeNumNewLine(lux - pins.analogReadPin(AnalogReadWritePin.P10))
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        states.setState("Mode" + convertToText(randint(1, Modes)))
    }
    if (Helligkeit > 20) {
        states.setState("Bewegung" + convertToText(randint(1, 10)))
    }
})
loops.everyInterval(5000, function () {
    lux = pins.analogReadPin(AnalogReadWritePin.P10)
})
