# How to (properly) break your design system

Source of [breakyourdesignsystem.com](https://breakyourdesignsystem.com/): plain HTML, CSS and a little JavaScript. There is no build step. Open `index.html` through any static server.

- `index.html`: all the text, images and videos, in reading order.
- `styles.css`: text styles at the top, then the position of every element. The desktop design is 1440px wide and the phone design (under 768px) is 320px wide, scaled to the screen.
- `script.js`: the scroll effects on desktop and the "scroll down" arrow.
- `images/`, `fonts/`: Inter and EB Garamond are served from here.

The videos are embedded from Vimeo and YouTube.
