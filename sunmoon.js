class Sun {
  constructor(img, x, y) {
    this.img = img;
    this.x = x;
    this.y = y;
    this.speed = 1.4; // seed of sun moving
  }

  show() {
    image(this.img, this.x, this.y, 75, 75); // draws sun img at pos
  }

  border() {
    if (this.x > width) {
      this.x = 0; // resets suns pos to left
    }
  }
}
