/**
 * Grove Speech Recognizer (UART, 9600 Baud)
 */
//% weight=100 color=#e8590c icon="\uf130" block="Spracherkennung"
namespace speechRecognizer {

    export enum Command {
        //% block="Turn on the light"
        LightOn = 1,
        //% block="Turn off the light"
        LightOff = 2,
        //% block="Play music"
        PlayMusic = 3,
        //% block="Pause"
        Pause = 4,
        //% block="Next"
        Next = 5,
        //% block="Previous"
        Previous = 6,
        //% block="Up"
        Up = 7,
        //% block="Down"
        Down = 8,
        //% block="Turn on the TV"
        TvOn = 9,
        //% block="Turn off the TV"
        TvOff = 10,
        //% block="Increase temperature"
        TempUp = 11,
        //% block="Decrease temperature"
        TempDown = 12,
        //% block="What’s the time"
        Time = 13,
        //% block="Open the door"
        DoorOpen = 14,
        //% block="Close the door"
        DoorClose = 15,
        //% block="Left"
        Left = 16,
        //% block="Right"
        Right = 17,
        //% block="Stopp"
        Stop = 18,
        //% block="Start"
        Start = 19,
        //% block="Mode 1"
        Mode1 = 20,
        //% block="Mode 2"
        Mode2 = 21,
        //% block="Go"
        Go = 22
    }

    let started = false
    let lastCommand = 0
    let handlers: { cmd: number, fn: () => void }[] = []

    /**
     * Startet die Verbindung zum Modul. Weckwort: "Hicell".
     * @param tx Pin, der mit RX des Moduls verbunden ist
     * @param rx Pin, der mit TX des Moduls verbunden ist
     */
    //% blockId=speech_init
    //% block="Spracherkennung starten TX %tx RX %rx"
    //% tx.defl=SerialPin.C17 rx.defl=SerialPin.C16
    export function init(tx: SerialPin, rx: SerialPin): void {
        serial.redirect(tx, rx, BaudRate.BaudRate9600)
        if (started) return
        started = true
        control.inBackground(function () {
            while (true) {
                let b = serial.read()
                if (b >= 1 && b <= 22) {
                    lastCommand = b
                    for (let h of handlers) {
                        if (h.cmd == b) h.fn()
                    }
                }
                basic.pause(10)
            }
        })
    }

    /**
     * Wird ausgeführt, wenn der gewählte Sprachbefehl erkannt wurde.
     */
    //% blockId=speech_on_command
    //% block="wenn Sprachbefehl %cmd erkannt"
    export function onCommand(cmd: Command, handler: () => void): void {
        handlers.push({ cmd: cmd, fn: handler })
    }

    /**
     * Der zuletzt erkannte Befehl als Zahl (1 bis 22, 0 = noch keiner).
     */
    //% blockId=speech_last
    //% block="letzter Sprachbefehl"
    export function lastCommandValue(): number {
        return lastCommand
    }
}
