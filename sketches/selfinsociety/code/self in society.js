let c;
let alpha;
let size;
let mouseface = false;

function mousePressed(){
	randomx = random(400);
	randomy = random(400);
	mouseface = true;
}

function face(colour,colour2,x,y,size){
	fill(colour);
	translate(x,y);
	scale(size);
	circle(0, 0, 100);

	fill(colour2);
	circle(-20,-12,7);
	circle(16,-12,7);
}

function setup() {
	let canvas = createCanvas(600, 600);
	canvas.parent("selfinsociety");
	background(240,186,64);
	noStroke()

}

function draw() {

	background(240,186,64);

	facesize = map(mouseX, 0, 330,0.5,3);
	alpha = map(mouseX,0,width,0,255);
	alpha2 = map(mouseY,0,width,0,255);
	c = color(199, 58, 51, alpha);
	eye = color(99,60,22,alpha);
	cblue = color(53,106,160,alpha2);
	eye2 = color(99,60,22,alpha2);

	push();
	face(cblue,eye2,330,50,1);
	pop();

	push();
	face(cblue,eye2,255,360,1);
	pop();

	push();
	face(cblue,eye2,60,60,1);
	pop();

	push();
	face(cblue,eye2,80,220,1);
	pop();

	push();
	face(cblue,eye2,250,210,1);
	pop();
	
	push();
	face(cblue,eye2,60,350,1);
	pop();
	
	push();
	face(c,eye,200,200,facesize);
	pop();

	push();
	face(cblue,eye2,200,100,1);
	pop();

	push();
	face(cblue,eye2,170,290,1);
	pop();

	push();
	face(cblue,eye2,350,160,1);
	pop();

	push();
	face(cblue,eye2,340,290,1);
	pop();

	if (mouseface){
		face(cblue,eye2,randomx,randomy,1);
	}
}
