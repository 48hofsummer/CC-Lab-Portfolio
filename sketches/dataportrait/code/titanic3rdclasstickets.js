let prices = [
  4404.92, 4404.92, 4404.92,
  4270.96, 4270.96, 4270.96,
  3794.22, 3794.22, 3794.22, 3794.22,
  3701.63, 3701.63,
  3100.78, 3100.78, 3100.78,
  3004.25, 3004.25, 3004.25, 3004.25, 3004.25,
  3004.25, 3004.25, 3004.25, 3004.25,
  2848.62, 2848.62, 2848.62, 2848.62,
  2846.65, 2846.65, 2846.65, 2846.65, 2846.65,
  2846.65, 2846.65, 2846.65, 2846.65, 2846.65,
  2643.74, 2643.74,
  2214.28, 2214.28,
  1715.87,
  1706.02,
  1678.44, 1678.44,
  1556.3, 1556.3, 1556.3, 1556.3, 1556.3, 1556.3,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1424.31, 1424.31, 1424.31, 1424.31, 1424.31,
  1268.68, 1268.68, 1268.68,
  789.97
];

let xpositions = [];
let ypositions = [];
let diameters = [];

let over = false;
let largest = 0
let smallest = 5000;

let largei;
let smalli;

function setup() {
	let canvas = createCanvas(600, 600);
	canvas.parent("dataportrait");
	//frameRate(5);

	for (i = 0; i< prices.length;i++){
		diameters[i]= map(prices[i],1,4405,1,40);
	}

	for (j = 0; j < prices.length; j++){
		xpositions[j] = random(50,550);
	}

	for (a = 0; a < prices.length; a++){
		ypositions[a] = random(150,550);
	}
}

function draw() {

	background(255);

	push();
	textSize(20);
	textAlign(CENTER);
	textFont('Courier New');
	fill(0);
	text ('How much 3rd Class Passengers from Cherbourg',300,40);
	text ('Paid for Titanic Tickets in USD$ Today',300,70);
	pop();
	noStroke();
	//fill(209,249,254);
	fill(87,180,233)
	rect(0,125,600,600);


	for (i=0; i < prices.length; i++){
		// let d = prices[i] / 50;
		if (prices[i]>largest ){
			largest = prices[i];
			largei = i;
		} else if (prices[i]< smallest){
			smallest = prices[i];
			smalli = i;
		}

		colour = map (prices[i],789,4405,0,255);
		opacity = map (prices[i],789,4405,0,255);
		
		colour2 = map (prices[i],789,4405,50,200);
		weight = map (prices[i],789,4405,1,7);
		s = color(colour,colour2,0);
		c = color(colour,colour2,0,opacity);
		stroke(s);
		strokeWeight(weight);
		fill(c)
		//circle(xpositions[i],ypositions[i],23);
		// translate (random(-5,5),random(-5,5));
		circle(xpositions[i],ypositions[i],diameters[i]);
		
	}
	push();
	circle(500,97, diameters[smalli]);
	stroke(255,200,0);
	pop();

	push();
	textFont('Courier New');
	fill(0);
	text('$789.97 USD',400,100);
	text('$4404.92 USD',135,100);
	pop();

	push();
	noStroke();
	fill(255,200,0);
	circle(100,100, diameters[largei]);
	pop();
}