# Assignment 1 - HTML, SVG & a First Plot
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![Observable](https://img.shields.io/badge/Observable-Notebook-blue.svg)](https://observablehq.com/) [![Plot](https://img.shields.io/badge/Observable_Plot-0.6-green.svg)](https://observablehq.com/plot/)

> Data Visualization. An info card laid out with CSS flexbox, a dual-lens camera phone drawn in SVG (hovering over the side button turns on the flash with a CSS sibling selector), and a scatterplot of IMDb rating against gross revenue for about 7,600 movies made with Observable Plot.

![Rendered notebook: info card, SVG camera phone and movie scatterplot](images/notebook.png)

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Assignment1.git`
2. `cd DataVisualization-Assignment1`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

**Usage example**
---
```js
// Scatterplot: movie score vs. gross earnings
Plot.plot({
  marks: [
    Plot.circle(movies, {x: "score", y: "gross", fill: "red"})
  ]
})
```
Hover over the phone's side button to turn on the camera flash.

**Data**
---
[Movies Dataset (IMDb)](https://github.com/ThomasFurtado/Movies-Dataset-IMDb): about 7,600 movies with rating, gross revenue and other details.

**Lessons learned**
---
Laying out a page with flexbox, building a drawing from basic SVG shapes, adding interaction with CSS alone, and making a first chart with Observable Plot.
