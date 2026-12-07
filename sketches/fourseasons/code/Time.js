let yweights = []; 
let xweights = [];

let R = []; 
let G = [];
let B = [];

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("fourseasons");
}

function draw() {   
	let spring = color(243, 175, 170);   	
	let summer = color(229, 230, 99); 
	let fall = color(253, 125, 15);
	let winter = color(142, 183, 229);

	let time = millis() % 4000;

	if (time <1000){
		for (let y = 0; y < height; y++) {
		let amount = y / height;
		let c = lerpColor(spring, summer, amount);
		stroke(c);
		line(y, 0, y, height);
		}
	}

	else if (time < 2000){
		for (let y = 0; y < height; y++) {
		let amount = y / height;
		let c = lerpColor(summer, fall, amount);
		stroke(c);
		line(y, 0, y, height);
		}
	}

	else if (time < 3000){
		for (let y = 0; y < height; y++) {
		let amount = y / height;
		let c = lerpColor(fall, winter, amount);
		stroke(c);
		line(y, 0, y, height);
		}
	}

	else {
		for (let y = 0; y < height; y++) {
		let amount = y / height;
		let c = lerpColor(winter, spring, amount);
		stroke(c);
		line(y, 0, y, height);
		}
	}
	for (i=0;i<9;i++){
		x = (i+1)*60;

		if (frameCount % 100 == 0){
		xweights[i] = random(0,8);
		//R[i] = random (0,255);
      //G[i]= random (0,255);
      //B[i] = random (0,255);
		}
		//stroke(R[i],G[i],B[i],100);
		strokeWeight(xweights[i]);
		
		line(x,0,x,600);
	}

	push();
	
	for (j=0;j<9;j++){
		y = (j+1)*60;

		if (frameCount % 60 == 0){
		yweights[j] = random(0,5);
		//R[j] = random (0,255);
      //G[j]= random (0,255);
      //B[j] = random (0,255);
		}

		//stroke(R[j],G[j],B[j],100);
		strokeWeight(yweights[j]);
		
		line(0,y,600,y);
	}
	pop();
}