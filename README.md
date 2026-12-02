# Shade Stick Angle Explorer

Move a virtual light and compare a vertical stick’s height, shadow length, and angle of elevation.

[Open the browser app](https://surfingcoder.com/apps/shade-stick-angle-explorer/)

![Browser capture of the working app](docs/demo.webp)

Move either slider or select an example. The diagram uses the same units horizontally and vertically. It represents parallel rays over flat ground, with elevation measured above the horizontal.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
