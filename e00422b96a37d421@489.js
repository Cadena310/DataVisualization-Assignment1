function _1(htl){return(
htl.html`<h1>Assignment 1</h1>`
)}

function _2(htl){return(
htl.html`<h2>1. Info (HTML & CSS)</h2>`
)}

function _3(htl){return(
htl.html`<style>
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
</div>`
)}

function _4(htl){return(
htl.html`<h2>2. Camera Phone (SVG & CSS)</h2>`
)}

function _5(htl){return(
htl.html`<style>
  #phone .outline{
    fill: purple;
  }
  #camera .camera{
    fill: rgb(40,40,40);
    stroke: black;
    stroke-width: 5;
  }
  #camera .flash{
    fill: DarkGray;
  }
  #camera .button:hover ~ .flash{
    fill:white;
  }
  #pokeball .pk-outline{
    fill: white;
    stroke: black;
    stroke-width:5;
  }
  #pokeball .pk-middle{
    fill: red;
    stroke: black;
    stroke-width: 3;
  }
  #pokeball .pk-button{
    fill: white;
    stroke: black;
    stroke-width:3;
  }
</style>

<!-- HTML -->
<!-- Phone -->
<svg id="phone" width="700" height="600">
  <rect class="outline" x="0" y="0" width="280" height="560" rx="30"></rect>
  <!-- Camera -->
  <g id="camera">
    <circle class=camera cx="50" cy="125" r="30"></circle>
    <circle class=camera cx="50" cy="50" r="30"></circle>
    <rect class="button"  x="280" y="60" width="10" height="65"></rect>
    <circle class="flash" cx="100" cy="87.5" r="15"></circle>
  </g>
  <!-- Logo -->
  <g id="pokeball">
    <circle class="pk-outline" cx="140" cy="280" r="60"></circle>
    <rect class="pk-middle" x="80" y="275" width="120" height="10"></rect>
    <circle class="pk-middle" cx="140" cy="280" r="20"></circle>
    <circle class="pk-button" cx="140" cy="280" r="15"></circle>
  </g>
</svg>`
)}

function _6(htl){return(
htl.html`<h2>3. Scatterplot (Plot)</h2>`
)}

async function _movies(d3){return(
await d3.csv("https://raw.githubusercontent.com/ThomasFurtado/Movies-Dataset-IMDb/refs/heads/main/movies.csv", d3.autoType)
)}

function _8(Plot,movies){return(
Plot.plot({
  marks: [
    Plot.circle(movies, {x: "score", y: "gross", fill:"red"})
  ]
})
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  main.variable(observer()).define(["htl"], _1);
  main.variable(observer()).define(["htl"], _2);
  main.variable(observer()).define(["htl"], _3);
  main.variable(observer()).define(["htl"], _4);
  main.variable(observer()).define(["htl"], _5);
  main.variable(observer()).define(["htl"], _6);
  main.variable(observer("movies")).define("movies", ["d3"], _movies);
  main.variable(observer()).define(["Plot","movies"], _8);
  return main;
}
