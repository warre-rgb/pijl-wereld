basic.forever(function () {
    if (input.compassHeading() > 45) {
        if (input.compassHeading() < 135) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # . # . #
                . . # . .
                . . # . .
                `)
        }
    }
    if (input.compassHeading() < (false && false)) {
        if (true) {
            basic.showLeds(`
                . . # . .
                . . # . .
                # . # . #
                . # # # .
                . . # . .
                `)
        }
    }
})
