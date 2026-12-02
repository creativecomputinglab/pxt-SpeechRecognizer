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
        //% block="Musik abspielen"
        PlayMusic = 3,
        //% block="Pause"
        Pause = 4,
        //% block="Weiter"
        Next = 5,
        //% block="Zurück"
        Previous = 6,
        //% block="Hoch"
        Up = 7,
        //% block="Runter"
        Down = 8,
        //% block="TV an"
        TvOn = 9,
        //% block="TV aus"
        TvOff = 10,
        //% block="Temperatur erhöhen"
        TempUp = 11,
        //% block="Temperatur senken"
        TempDown = 12,
        //% block="Wie spät ist es"
        Time = 13,
        //% block="Tür öffnen"
        DoorOpen = 14,
        //% block="Tür schließen"
        DoorClose = 15,
        //% block="Links"
        Left = 16,
        //% block="Rechts"
        Right = 17,
        //% block="Stopp"
        Stop = 18,
        //% block="Start"
        Start = 19,
        //% block="Modus 1"
        Mode1 = 20,
        //% block="Modus 2"
        Mode2 = 21,
        //% block="Los"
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
