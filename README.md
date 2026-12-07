# Assignment 1 - HTML, SVG & a First Plot
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![Observable](https://img.shields.io/badge/Observable-Notebook-blue.svg)](https://observablehq.com/) [![Plot](https://img.shields.io/badge/Observable_Plot-0.6-green.svg)](https://observablehq.com/plot/)

> Data Visualization. An info card laid out with CSS flexbox, a dual-lens camera phone drawn in SVG (hovering over the side button turns on the flash with a CSS sibling selector), and a scatterplot of IMDb rating against gross revenue for about 7,600 movies made with Observable Plot.

![Rendered notebook: info card, SVG camera phone and movie scatterplot](images/notebook.png)

*Full notebook - Part 1 info card (top), Part 2 camera phone (middle), Part 3 scatterplot (bottom)*

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Assignment1.git`
2. `cd DataVisualization-Assignment1`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

**Walkthrough**
---
The notebook is split into three parts. Parts 1 and 2 use only HTML, CSS and SVG with no libraries. Part 3 uses Observable Plot.

### Part 1 - Info card (HTML & CSS)
**Goal:** a header with my name on the left and the course title and date on the right, laid out with flexbox and styled with CSS only.

**Approach:** the outer `#info` box uses `display: flex` with `justify-content: space-between` to push the two sides apart. The right side gets a border and right-aligned, italic, non-bold text.

```html
<style>
#info.box {
  display: flex;
  justify-content: space-between;
  font-family: Arial;
}
#left .name {
  color: green;
}
#right {
  border: 2px solid green;
  padding: 1% .5%;
  text-align: right;
}
#right .course-title,
       .date  {
  color: blue;
  font-style: italic;
  font-weight: normal;
}
</style>

<div id="info"
  <div class="box">
    <div id="left"> <!-- My info -->
      <h1 class="name">Alexander Cadena</h1>
    </div>
    <div id="right">  <!-- Class Info -->
      <h3 class="course-title">Data Visualization</h3>
      <h3 class="date">2026-01-28</h3>
    </div>
  </div>
</div>
```

### Part 2 - Camera phone (SVG & CSS)
**Goal:** draw a dual-lens phone using only basic SVG shapes, and make the flash light up when you hover over the side button, using CSS alone.

**Approach:** the phone body is a rounded `<rect>`. The two lenses and the flash are `<circle>`s, and the logo is a Poké Ball made from circles and a rect. The hover effect uses the general sibling combinator (`~`): the button comes before the flash in the same `<g>`, so `.button:hover ~ .flash` can restyle the flash.

```html
<style>
  #phone .outline   { fill: purple; }
  #camera .camera   { fill: rgb(40,40,40); stroke: black; stroke-width: 5; }
  #camera .flash    { fill: DarkGray; }
  #camera .button:hover ~ .flash { fill: white; }   /* hover the button -> flash turns on */
  #pokeball .pk-outline { fill: white; stroke: black; stroke-width: 5; }
  #pokeball .pk-middle  { fill: red;   stroke: black; stroke-width: 3; }
  #pokeball .pk-button  { fill: white; stroke: black; stroke-width: 3; }
</style>

<svg id="phone" width="700" height="600">
  <!-- Phone body -->
  <rect class="outline" x="0" y="0" width="280" height="560" rx="30"></rect>
  <!-- Camera: two lenses, side button, flash -->
  <g id="camera">
    <circle class=camera cx="50" cy="125" r="30"></circle>
    <circle class=camera cx="50" cy="50" r="30"></circle>
    <rect class="button" x="280" y="60" width="10" height="65"></rect>
    <circle class="flash" cx="100" cy="87.5" r="15"></circle>
  </g>
  <!-- Logo -->
  <g id="pokeball">
    <circle class="pk-outline" cx="140" cy="280" r="60"></circle>
    <rect class="pk-middle" x="80" y="275" width="120" height="10"></rect>
    <circle class="pk-middle" cx="140" cy="280" r="20"></circle>
    <circle class="pk-button" cx="140" cy="280" r="15"></circle>
  </g>
</svg>
```

### Part 3 - Scatterplot (Observable Plot)
**Goal:** plot each movie's gross revenue against its IMDb score in two steps: load the data, then plot it.

**Step 1: load the data.** `d3.autoType` converts numeric columns from strings to numbers as the CSV loads.
```js
movies = await d3.csv(
  "https://raw.githubusercontent.com/ThomasFurtado/Movies-Dataset-IMDb/refs/heads/main/movies.csv",
  d3.autoType
)
```

**Step 2: plot.** One `circle` mark, with score on the x-axis and gross on the y-axis.
```js
Plot.plot({
  marks: [
    Plot.circle(movies, {x: "score", y: "gross", fill: "red"})
  ]
})
```

**Data**
---
[Movies Dataset (IMDb)](https://github.com/ThomasFurtado/Movies-Dataset-IMDb): 7,668 movies with rating, gross revenue and other details.

**Lessons learned**
---
Laying out a page with flexbox, building a drawing from basic SVG shapes, adding interaction with CSS alone, and making a first chart with Observable Plot.
