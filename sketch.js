let mainBG;
let sun, sunImg;
let SunX, SunY;
let cityArray = [];
let currnentImg;
let cityIndex = 0;
let x;
let y;
let size1;

//create an array to house star objects
let starsArray = [];

function preload() {
  // Loads background and sun images
  mainBG = loadImage("cityBG.png");
  sunImg = loadImage("sun.png");
  for (let i = 1; i < 13; i++) {
    cityArray[i - 1] = loadImage(`city${i}.png`);
  }
  currnentImg = cityArray[0];
}

function setup() {
  createCanvas(800,600);
  sun = new Sun(sunImg, 55, 70);

  //for loop that creates new star objects and puts them into array
  for (let i = 0; i < 400; i++) {
    // Create 20 stars
    starsArray.push(new Stars()); // Add a new Stars object to the array
  }
}

function draw() {
  background(BackgroundGradient(sun.x));

  sun.show();
  sun.border();

  //make this loop execute only when cityindex is above 11
  //use for loop to call .show() on each stars in the array
  if (cityIndex >= 11) {
    console.log("stars");
    for (let i = 0; i < starsArray.length; i++) {
      starsArray[i].show();
    }
  }

  // puts the mainBG image in front of the gradient
  image(currnentImg, 0, 0, width, height); // puts maing bg infornt of gradient
}

// Function to make it day to night
function BackgroundGradient(i) {
  i = map(i, 0, width, 0, 1);
  let dayColor = color(135, 206, 235); // day sky
  let nightColor = color(25, 25, 100); // night sky
  let gradient = lerpColor(dayColor, nightColor, i);
  return gradient;
}

function imageScroll(cityArray) {
  i = map(i, 0, width, 0, 1);
}

function mouseWheel(event) {
  console.log(event.deltaY);

  if (event.deltaY == 100) {
    sun.x -= 30;
    cityIndex--;
  } else if (event.deltaY == -100) {
    sun.x += 30;
    cityIndex++;
  }
  //if statement to fix cityindex to a static value once array length exceeded
  if (cityIndex > 11) {
    cityIndex = 11;
  } else if (cityIndex < 0) {
    cityIndex = 0;
  }
  currnentImg = cityArray[cityIndex];
}
