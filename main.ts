function v2 (num: number) {
    pins.analogWritePin(AnalogPin.P16, num)
    pins.digitalWritePin(DigitalPin.P14, 0)
    pins.digitalWritePin(DigitalPin.P15, 1)
}
input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P3, 180)
    dfplayermini.playFile(randint(1, 8), dfplayermini.isRepeat.No)
    if (m1 == 0) {
        m1 = 1
    } else {
        m1 = 0
    }
})
input.onPinPressed(TouchPin.P2, function () {
	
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
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P3, 0)
    if (m2 == 0) {
        m2 = 1
    } else {
        m2 = 0
    }
})
function r2 (num: number) {
    pins.analogWritePin(AnalogPin.P16, num)
    pins.digitalWritePin(DigitalPin.P14, 1)
    pins.digitalWritePin(DigitalPin.P15, 0)
}
let m2 = 0
let m1 = 0
m1 = 0
m2 = 0
let p1 = 800
let p2 = 800
let lux = pins.analogReadPin(AnalogReadWritePin.P10)
dfplayermini.connect(SerialPin.P0, SerialPin.P1)
dfplayermini.setVolume(30)
dfplayermini.setEQ(dfplayermini.EQ.Rock)
OLED.init(128, 64)
OLED.writeStringNewLine("START")
led.enable(false)
pins.servoWritePin(AnalogPin.P3, 0)
basic.forever(function () {
    OLED.writeNumNewLine(lux - pins.analogReadPin(AnalogReadWritePin.P10))
    basic.pause(200)
    if (m1 == 0) {
        v1(p1)
    } else {
        r1(p1)
    }
    if (m2 == 0) {
        v2(p2)
    } else {
        r2(p2)
    }
    OLED.clear()
})
