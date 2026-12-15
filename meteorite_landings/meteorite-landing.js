// Meteorites near our school
// p5 canvas on top of a MapLibre map. Needs a web server because loadTable reads a CSV.
// Meteorite_Landings.csv must be in the same folder (same capital letters!).

let myMap;
let canvas;
let meteorites;
let clickedPoint = null;
let closest = null;

const options = {
  container: 'map',
  // positron is a pale grey basemap from OpenFreeMap (no key needed)
  style: 'https://tiles.openfreemap.org/styles/positron',
  center: [-123.246, 49.2606], // UBC (lng, lat)
  zoom: 3                       // most of North America
};

function preload() {
  meteorites = loadTable('Meteorite_Landings.csv', 'csv', 'header');
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent('canvasHolder');

  myMap = new maplibregl.Map(options);

  // only draw when the map moves, not every frame
  noLoop();
  myMap.on('move', redraw);
  myMap.on('load', redraw);

  // teacher clicks the school, we find the closest meteorite
  myMap.on('click', function (e) {
    clickedPoint = { lat: e.lngLat.lat, lng: e.lngLat.lng };
    findClosest();
    redraw();
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}

// the two bridge functions from the tutorial
function latLngToPixel(lat, lng) {
  return myMap.project([lng, lat]);
}
function pixelToLatLng(x, y) {
  return myMap.unproject([x, y]);
}

function draw() {
  clear();
  noStroke();

  // MULTIPLY makes overlapping circles darker, so dense areas show up on the pale map
  blendMode(MULTIPLY);

  for (let i = 0; i < meteorites.getRowCount(); i++) {
    const lat = Number(meteorites.getString(i, 'reclat'));
    const lng = Number(meteorites.getString(i, 'reclong'));
    const mass = Number(meteorites.getString(i, 'mass (g)'));
    const fall = meteorites.getString(i, 'fall');

    if (isNaN(lat) || isNaN(lng)) continue; // skip rows with no location
    const pos = latLngToPixel(lat, lng);

    // area follows mass (square root), zoom makes them a bit bigger
    let size = sqrt(mass) * 0.01 * myMap.getZoom();
    size = constrain(size, 3, 40);

    if (fall === 'Fell') {
      fill(230, 100, 0, 150);  // orange = people saw it fall
    } else {
      fill(60, 90, 200, 120);  // blue = found later
    }
    ellipse(pos.x, pos.y, size, size);
  }

  blendMode(BLEND);

  // line from the school to the closest meteorite
  if (clickedPoint && closest) {
    const s = latLngToPixel(clickedPoint.lat, clickedPoint.lng);
    const c = latLngToPixel(closest.lat, closest.lng);
    stroke(0);
    strokeWeight(2);
    line(s.x, s.y, c.x, c.y);
    fill(255, 0, 80);
    noStroke();
    rectMode(CENTER);
    rect(s.x, s.y, 12, 12); // school marker
  }
}

function findClosest() {
  let best = null;
  let bestKm = Infinity;
  for (let i = 0; i < meteorites.getRowCount(); i++) {
    const lat = Number(meteorites.getString(i, 'reclat'));
    const lng = Number(meteorites.getString(i, 'reclong'));
    if (isNaN(lat) || isNaN(lng)) continue;
    const km = distanceKm(clickedPoint.lat, clickedPoint.lng, lat, lng);
    if (km < bestKm) {
      bestKm = km;
      best = {
        name: meteorites.getString(i, 'name'),
        fall: meteorites.getString(i, 'fall'),
        mass: Number(meteorites.getString(i, 'mass (g)')),
        lat: lat,
        lng: lng
      };
    }
  }
  closest = best;
  document.getElementById('result').innerHTML =
    '<b>Closest meteorite:</b> ' + best.name + '<br>' +
    (best.fall === 'Fell' ? 'Seen to fall' : 'Found') + ', ' +
    (best.mass / 1000).toFixed(1) + ' kg<br>' +
    'About ' + bestKm.toFixed(0) + ' km from your click';
}

// haversine formula (distance on a sphere), I found it online
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = radians(lat2 - lat1);
  const dLng = radians(lng2 - lng1);
  const a = sin(dLat / 2) * sin(dLat / 2) +
            cos(radians(lat1)) * cos(radians(lat2)) * sin(dLng / 2) * sin(dLng / 2);
  return 2 * R * asin(sqrt(a));
}
