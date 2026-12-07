let fish;
let legs;
let body;

async function setup() {
	let canvas = createCanvas(600, 630);
	canvas.parent("fishonland");
	background(15,56,45);
	noStroke();

	angleMode(DEGREES);
	
	fish = await loadImage("fish.png");
	legs = await loadImage("legs.png");
	body = await loadImage("body.png");
	
	let w = 300;
	let h = fish.height * (w / fish.width);
	
	//image(fish,60,0,w,h);
	//image(body,60,200,w,h);
	//image(legs,60,385,w,h);
	
}

function draw() {
	drawfish();
	drawbody();
}

function drawbody(){
	arms();
	swimsuit();
	drawleg();
	shoes();
}

function shoes(){
	push();
	fill(33,115,137);
	beginShape();

	vertex(151, 552);
	vertex(140, 559);
	vertex(96, 562);
	vertex(92, 581);
	vertex(101, 589);
	vertex(202, 590);
	vertex(199, 590);
	vertex(189, 554);
	vertex(171, 565);

	endShape(CLOSE);
	pop();

	push();
	fill(33,115,137);
	beginShape();

	vertex(284, 554);
vertex(309, 550);
vertex(309, 598);
vertex(293, 611);
vertex(267, 603);
vertex(254, 593);
vertex(267, 585);

	endShape(CLOSE);
	pop();
}

function drawleg(){

	push();
	fill(119,186,185);
	beginShape();

	vertex(183, 346);
	vertex(215, 405);
	vertex(186, 556);
	vertex(172, 565);
	vertex(152, 552);

	endShape(CLOSE);
	pop();

	push();
	fill(119,186,185);
	beginShape();

	vertex(297, 348);
	vertex(245, 404);
	vertex(285, 555);
	vertex(298, 564);
	vertex(308, 551);

	endShape(CLOSE);
	pop();
}

function swimsuit(){
	push();
	fill(211,209,143);
	beginShape();

	vertex(176, 211);
	vertex(151, 218);
	vertex(159, 259);
	vertex(146, 274);
	vertex(212, 405);
	vertex(243, 403);
	vertex(298, 345);
	vertex(300, 280);
	vertex(286, 259);
	vertex(284, 212);
	vertex(270, 210);
	vertex(269, 249);
	vertex(188, 250);

	endShape(CLOSE);
	pop();
}

function arms(){
	push();
	fill(119,186,185);
	beginShape();

	vertex(195, 191);
	vertex(232, 187);
	vertex(249, 168);
	vertex(252, 212);
	vertex(315, 225);
	vertex(299, 284);
	vertex(150, 278);
	vertex(127, 228);
	vertex(201, 213);

	endShape(CLOSE);
	pop();
}

function fishbody(x,y,angle){
	push();
	fill(92,131,171);
	
	translate(x,y);
	rotate(angle);
	
	beginShape();

	vertex(-114, 40);
	vertex(-38, -26);
	vertex(7, -26);
	vertex(51, -4);
	vertex(84, 35);
	vertex(33, -2);
	vertex(-22, -15);

	endShape(CLOSE);
	pop();
	
}

function fishtail(degree, b){
	push();
	fill(95,167,b);

	translate(305, 98);
	rotate(degree);
	translate(-305, -98);
	
	beginShape();

	vertex(310,80);
	vertex(337,27);
	vertex(350,37)
	endShape(CLOSE);	
	pop();
	
}

function fishskin(){
	fill(33,115,137);
	beginShape();

	vertex(167,64);
	vertex(236,66);
	vertex(220,150);
	vertex(186,154);

	endShape(CLOSE);

	beginShape();

	vertex(244,70);
	vertex(263,82);
	vertex(240,141);
	vertex(229,146);

	endShape(CLOSE);

	beginShape();

	vertex(270,86);
	vertex(287,98);
	vertex(254,132);

	endShape(CLOSE);
}

function drawfish(){
	push();
	
	fishbody(180,160,180);
	fishbody(210,50,0);

	fishtail(150);
	fishtail(30,150);
	fishtail(55,180);
	fishtail(90,190);
	fishtail(115,200);

	fishskin();

	pop();
	fill(211,209,143);
	circle(125,109,35);
	push();
	fill(0);
	circle(125,109,20);
	pop();

	beginShape();

	vertex(144,77);
	vertex(151,95);
	vertex(155,113);
	vertex(134,139);
	vertex(163,120);
	vertex(158,94);

	endShape(CLOSE);
}

/* vertex(98,96);
	vertex(174,30);
	vertex(219,30);
	vertex(263,52);
	vertex(296,91);
	vertex(245,54);
	vertex(190,41); */