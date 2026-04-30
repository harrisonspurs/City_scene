class Stars {
  constructor() {
    // designating variables
    this.x = random(width);
    this.y = random(height);
    this.size1 = random(1, 4);
  }

  show() {
    fill(255);
    ellipse(this.x, this.y, this.size1, this.size1);
  }
}
