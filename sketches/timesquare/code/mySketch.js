function setup() {
	let canvas = createCanvas(600, 600);
	canvas.parent("timesquare");
	background(250);
	noStroke();
	rectMode(CENTER);
	angleMode(DEGREES);
	blendMode(HARD_LIGHT);
}

function draw() {
	
	frameRate(2);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,100,150);

	push();
	translate(120,-110);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,100,150);
	pop();
	
	push();
	rotate(20)
	translate (-50,-20);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,100,150);
	pop();

	push();
	translate(-100,-130);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,170,80);
	pop();
	
	push();
	rotate(350)
	translate (70,120);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,100,150);
	pop();

	push();
	rotate(10)
	translate (-80,50);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,80,150);
	pop();

	push();
	rotate(350);
	translate (-100,-90);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,80,150);
	pop();
	
	push();
	translate(70,10);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,120,70);
	pop();

	push();
	rotate(3);
	translate(10,130);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,150,80);
	pop();

	push();
	rotate(330);
	fill(random(0,250),random(0,250),random(0,250));
	rect(200,200,150,90);
	pop();

	push();
	noFill()
	//frameRate(60);
	//scale(mouseX/width);
	strokeWeight(3);
	stroke('#ffd700');
	circle(200,200,15);
	circle(200,200,30);
	circle(200,200,50);
	circle(200,200,70);
	circle(200,200,100);
	circle(200,200,150);
	circle(200,200,200);
	circle(200,200,270);
	circle(200,200,350);
	circle(200,200,450);
	pop();
	
}

// circle(mouseX, mouseY, 100);
//	scale(mouseX/10)
//	scale(width/2)