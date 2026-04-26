input.onSound(DetectedSound.Loud, function () {
    if (LigthOn) {
        basic.showLeds(`
            # # # # #
            # . . . #
            # . # . #
            # . . . #
            # # # # #
            `)
    } else {
        basic.clearScreen()
    }
    LigthOn = !(LigthOn)
})
let LigthOn = false
input.setSoundThreshold(SoundThreshold.Loud, 64)
