class Polygon {
    constructor(name ,x=50,y=50) {
        this.name = name;
        this.x=x;
        this.y=y;
    if (new.target === Polygon) {
      throw new Error("Cannot instantiate abstract class 'Shape' directly.");
    }
    }

    calculateParameter() {
        return 0;
    }

    calculateArea() {
        return 0;
    }

    toString() {
        return `Shape: ${this.name} | Parameter: ${this.calculateParameter().toFixed(3)} | Area: ${this.calculateArea().toFixed(3)}`;
    }
    draw(ctx) {
        ctx.fillStyle = "black";
        
    }
}

class Rectangle extends Polygon {
    constructor(width, length,x,y) {
        super("Rectangle",x,y);
        this.width = width;
        this.length = length;
    }

    calculateParameter() {
        return 2 * (this.width + this.length);
    }

    calculateArea() {
        return this.length * this.width;
    }
    draw(ctx) {
        super.draw(ctx); 
        ctx.fillRect(this.x, this.y, this.width, this.length);
    }
}

class Square extends Rectangle {
    constructor(side,x,y) {
        super(side, side,x,y);
        this.name = "Square";
        this.side = side;
    }

    // calculateParameter() {
    //     return 4 * this.side;
    // }

    // calculateArea() {
    //     return this.side ** 2;
    // }
}

class Circle extends Polygon {
    constructor(r,x,y) {
        super("Circle",x,y);
        this.r = r;
    }

    calculateArea() {
        return Math.PI * (this.r ** 2);
    }

    calculateParameter() {
        return 2 * Math.PI * this.r;
    }
    draw(ctx) {
        super.draw(ctx);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Triangle extends Polygon {
    constructor(s1, s2, s3,x,y) {
        super("Triangle",x,y);
        this.s1 = s1;
        this.s2 = s2;
        this.s3 = s3;
    }

    calculateParameter() {
        return this.s1 + this.s2 + this.s3;
    }

    calculateArea() {
        const s = this.calculateParameter() / 2; 
        return Math.sqrt(s * (s - this.s1) * (s - this.s2) * (s - this.s3));
    }
    draw(ctx) {
        super.draw(ctx);
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.s1, this.y);
        ctx.lineTo(this.x, this.y + this.s2); 
        ctx.closePath();
        ctx.fill();
    }
}
//canvas

    let canvas = document.getElementById("c1");
    let ctx = canvas.getContext("2d");
///////////////////////////////////////////
const Shapes = [
    new Rectangle(110, 60, 20, 100),    
    new Square(90, 150, 100),           
    new Circle(50, 320, 140),           
    new Triangle(80, 80, 80, 400, 100)
    //new Polygon("ff",14,22)
];

Shapes.forEach(shape => {
    console.log(shape.toString());
    shape.draw(ctx);
});