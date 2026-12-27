input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    basic.showString("I'm happy")
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(10)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
    basic.showString("I'm sad")
})
input.onGesture(Gesture.Shake, function () {
    basic.showString("Hiya!")
})
