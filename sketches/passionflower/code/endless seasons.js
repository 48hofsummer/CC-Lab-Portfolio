let cols = 6;

function setup() {
	let canvas = createCanvas(600, 600);
	canvas.parent("passionflower");
	rectMode(CENTER);
	background(0);

	let spring = color(243, 175, 170);   	
	let summer = color(229, 230, 99); 
	let fall = color(253, 125, 15);
	let winter = color(142, 183, 229);
}

function draw() {
	let cell = width / cols;
	let beat = floor(frameCount / 60);
	noFill();
	strokeWeight(1.5);
	
	for (i = 0; i<cols; i++){
		for(j=0;j<cols;j++){
			let x = i * cell + cell / 2;   // center of this cell
			let y = j * cell + cell / 2;

			R = map(j,0,cols,0,255);
			G = map(i,0,cols,255,0);

			let d = dist(x, y, mouseX, mouseY);
			let colour = map(d, 0, 600, 50, 250); 
			
			for(d =1; d<150;d+=5){
				if ((i + j + beat) % 2 == 0) {
					stroke(R,G,80);
				} else {
					stroke(colour,0,0);
				}
				//stroke(255 - R/2, G/4, 0);
				circle(x,y,d);
				//circle(mouseX,mouseY,d);
			}
		}
	}
}