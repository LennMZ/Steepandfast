
// Define strokeHue as a global variable. This variable
// will be used to color each line.
let strokeHue = 20;

function setup() {
  createCanvas(1280, 7200);

  // Remove the bezier stroke fills and establish a new
  // stroke weight. Change the color mode to HSB.
  noFill();
  strokeWeight(2);
  colorMode(HSB);
}

function draw() {
  describe(
    'Steep and Fast Project One'
  );

  background(255,0,0);
    
    stroke(100);
     bezier(-200, -200, 1000, 1000, 400, -200, 700, -700);
     bezier(-200, -200, 1100, 1100, 500, -300, 800, -800);
   
    // bezier(-500, 600, -400, 0, 0, 0, 500, 500, -500, 600, 600, 1000);
    // bezier(x-500 - i / 2, 0 + i, 600, -400, 0, 0, 0, 500, 500, -500);
    //  bezier(mouseX - i / 2, 0 + i, 410, 20, 440, 300, 240 - i / 16, 300 + i / 8);
    // bezier(x1, y1, z1, x2, y2, z2, x3, y3, z3, x4, y4, z4)

  }


