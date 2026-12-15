// Symbol scenarios
// User types lat, long and a data value. The sketch draws a symbol
// on a plate carree map (x = long + 180, y = 90 - lat), scaled by 2.

let scale = 2;

let latBox, longBox, valueBox, message;

// every plotted point is kept here so they all stay on the map
let points = [];

function setup() {
  createCanvas(360 * scale, 180 * scale);

  createP("Latitude (-90 to 90):");
  latBox = createInput("49.26");

  createP("Longitude (-180 to 180):");
  longBox = createInput("-123.25");

  createP("Data value:");
  valueBox = createInput("150");

  let button = createButton("Plot");
  button.mousePressed(plotPoint);

  let clearButton = createButton("Clear");
  clearButton.mousePressed(function () {
    points = [];
    message.html("Map cleared.");
  });

  message = createP("Type three numbers and click Plot.");
}

// my simple projection (plate carree)
function getX(long) {
  return (long + 180) * scale;
}
function getY(lat) {
  return (90 - lat) * scale;
}

function plotPoint() {
  let lat = float(latBox.value());
  let long = float(longBox.value());
  let dataValue = float(valueBox.value());

  // trap invalid inputs. isNaN catches letters or empty box
  if (isNaN(lat) || lat < -90 || lat > 90) {
    message.html("Not plotted: latitude must be a number between -90 and 90.");
    return;
  }
  if (isNaN(long) || long < -180 || long > 180) {
    message.html("Not plotted: longitude must be a number between -180 and 180.");
    return;
  }
  if (isNaN(dataValue)) {
    message.html("Not plotted: data value must be a number.");
    return;
  }

  let x = getX(long);
  let y = getY(lat);
  points.push({ homeX: x, homeY: y, x: x, y: y, value: dataValue });

  if (dataValue < 0) {
    message.html("Negative value, drew a red X.");
  } else {
    message.html("Plotted a symbol with width " + symbolWidth(dataValue) + ".");
  }
}

// the size classes from the assignment
function symbolWidth(value) {
  if (value <= 100) {
    return 5;
  } else if (value <= 200) {
    return 10;
  } else {
    return 15;
  }
}

function drawSymbol(x, y, value) {
  if (value < 0) {
    stroke(255, 0, 0);
    strokeWeight(2);
    line(x - 4, y - 4, x + 4, y + 4);
    line(x - 4, y + 4, x + 4, y - 4);
  } else {
    noStroke();
    fill(0);
    circle(x, y, symbolWidth(value));
  }
}

function drawGrid() {
  stroke(200);
  strokeWeight(1);
  for (let long = -180; long <= 180; long += 30) {
    line(getX(long), 0, getX(long), height);
  }
  for (let lat = -90; lat <= 90; lat += 30) {
    line(0, getY(lat), width, getY(lat));
  }
  // equator and prime meridian a bit darker
  stroke(140);
  line(0, getY(0), width, getY(0));
  line(getX(0), 0, getX(0), height);

  noStroke();
  fill(120);
  textSize(9);
  text("0", getX(0) + 2, 10);
  text("Equator", 4, getY(0) - 3);
}

function draw() {
  background(225, 238, 248);
  drawGrid();

  // challenge: symbol moves away when the mouse comes close, then comes back
  for (let p of points) {
    let d = dist(mouseX, mouseY, p.homeX, p.homeY);
    let targetX = p.homeX;
    let targetY = p.homeY;
    if (d < 25) {
      targetX = p.homeX + 30;
      targetY = p.homeY - 30;
    }
    // move a little bit each frame so it looks smooth
    p.x = p.x + (targetX - p.x) * 0.2;
    p.y = p.y + (targetY - p.y) * 0.2;

    // line back to the real location when it is moved away
    if (dist(p.x, p.y, p.homeX, p.homeY) > 1) {
      stroke(100);
      strokeWeight(1);
      line(p.homeX, p.homeY, p.x, p.y);
    }
    drawSymbol(p.x, p.y, p.value);
  }
}
