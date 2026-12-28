# Shade Stick Angle Explorer

Move a virtual light and compare a vertical stick’s height, shadow length, and angle of elevation.

[Open the browser app](https://surfingcoder.com/apps/shade-stick-angle-explorer/)

![Browser capture of the working app](docs/demo.webp)

Move either slider or select an example. The diagram uses the same units horizontally and vertically. It represents parallel rays over flat ground, with elevation measured above the horizontal.

## Run locally

Enter a measured shadow length and choose **Estimate elevation** to solve for the light angle using the current stick height. The diagram updates when the result falls within its 6°–84° range.

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.

## Explore Shadow length (m)

Compare low and high sun. Shallow angles produce much longer shadows. Choose a row below the workspace to apply its setting to the main diagram. The chart samples Sun elevation (°) while holding other settings fixed. The current value appears above the bars even between sampled rows. A dash indicates an unavailable result.

![Interactive parameter study](docs/study.webp)
