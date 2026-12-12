

// My painting and the different parts that I will be animating
let Painting, Lipstick, Cigarette;

async function setup() {
  createCanvas(600, 800);

  Painting = await loadImage("assets/background.png");
  Lipstick = await loadImage("assets/lipstick.png");
  Cigarette = await loadImage("assets/cigarette.png");
}

function draw() {
  image(Painting, 0, 0, 600, 800);
  image(Lipstick, 0, 0, 600, 800);
  image(Cigarette, 0, 0, 600, 800);

stroke(25, 25, 25, 180);
strokeWeight(2);

fill(255, 200, 80, 138);
triangle(100, 100, 250, 80, 180, 300);
}