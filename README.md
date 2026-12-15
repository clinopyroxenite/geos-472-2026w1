## What I make

A web page where the user type three number (latitude, longitude, and data value) in three text box, click **Plot**, and then the sketch draw a symbol on a simple world grid in the right position. All the points stay on the map, and there is a **Clear** button to remove them.

## Method

1. I start without text box first, like the assignment suggest. I put fixed value `lat = 49.26`, `long = -123.25`, `dataValue = 150` and try to make the plotting work.
2. For the position I use the plate carrée formula from class:
   - `x = long + 180`
   - `y = 90 - lat`

   The canvas is only 360 × 180 if I use it directly, which is too small, so I multiply everything by `scale = 2`. So canvas is 720 × 360.
3. For the symbol size I use if / else if / else (conditional from chapter 5):
   - 0 to 100 → width 5, black
   - more than 100 until 200 → width 10, black
   - more than 200 → width 15, black
   - negative → small red X
4. After the plotting work, I add three input box with `createInput()` and one button with `createButton()`. When the button is click, the function `plotPoint()` read the value from the box with `.value()` and change them to number with `float()`.
5. Trapping the wrong input: if the latitude is not between -90 and 90, or longitude not between -180 and 180, or the box have letter / is empty (`isNaN`), the point is not plotted and a message show what is wrong.
6. I draw a grid every 30 degree, and make the equator and prime meridian darker so it is easier to see where the point should be.
7. Challenge: when the mouse go close to a symbol (less than 25 pixel), the symbol move away a little bit (up and right) so we can see what under it. A grey line connect the symbol to the original place. When mouse go away, the symbol slowly come back. I make it slowly by moving 20% of the distance every frame.

## Testing

I test with these input:

| lat | long | value | result |
|---|---|---|---|
| 49.26 | -123.25 | 150 | width 10 circle at Vancouver area ✔ |
| -33 | 151 | -5 | red X near Sydney ✔ |
| 10 | 151 | 500 | width 15 circle ✔ |
| 100 | 151 | 500 | not plotted, latitude message ✔ |
| 0 | 200 | 50 | not plotted, longitude message ✔ |
| abc | 0 | 50 | not plotted ✔ |
| 90 | 180 | 100 | plotted on the corner, width 5 ✔ (100 is "inclusive") |

## What I try and not work well

- At first I use `int()` instead of `float()`, so 49.26 become 49. I change to `float()`.
- The assignment say value should be 0 or more, but also say to draw red X for negative. So I decide negative value is still plotted but as red X, not rejected.
- When two symbol are very close, both of them move away at the same time, and the lines cross. I did not fix this.

## Findings

- Plate carrée is the simplest projection, it just treat longitude and latitude as x and y. From what I read online, it is also called equirectangular projection, and it stretch the area near the poles a lot.
- The minus in `y = 90 - lat` is important because in canvas y go down, so without it the north will be at the bottom.

## Sources I used

- p5.js reference (`createInput`, `createButton`, `float`, `isNaN`): https://p5js.org/reference/
- Wikipedia, Equirectangular projection: https://en.wikipedia.org/wiki/Equirectangular_projection
