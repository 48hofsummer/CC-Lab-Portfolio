let scene = "1.1";
let imgs = [];
let hourimgs = [];
let stopBox;
let frozen = null; // holds the frozen time, or null when the clock is running
let music;
let musicStarted = false;
let arrowBtn = null; 

let selected = -1; // index of the clicked box, -1 = none

// enlarged panel position and size 
const PANEL_X = 960;
const PANEL_Y = 140;
const PANEL_W = 280;
const PANEL_H = PANEL_W * 3 / 4;

const STYLE = {
  title: { size: 50, style: "normal",   y: 100, leading: 45 },                  // HOUR ONE
  meta:  { size: 16, style: "bold", y: 370, lineGap: 20 },     // date + location
  body:  { size: 14, style: "normal", y: 430, leading: 17 }      // paragraph
};
async function setup() {
	let canvas = createCanvas(1280, 720);
  canvas.parent("sketch-holder");
	textAlign(CENTER, CENTER);
	noStroke();

	music = createAudio("Angelsong.mp3");
	//music.hide();
	music.volume(0.5)

	startMusic(); 

	// stopBox = createCheckbox(" pause", false);
	// stopBox.position(300, 680);          // bottom-left, inside the canvas
	// stopBox.style("font-size", "20px");
	// stopBox.changed(() => {
	//   frozen = stopBox.checked() ? new Date() : null;
	// });
	
	for (let i = 1; i <= 21; i++) {
    imgs.push(await loadImage(i + ".png"));
  }

// left clock
hourimgs.push(new Box(232, 75, 92, 69, imgs[0]));
hourimgs.push(new Box(125, 116, 92, 69, imgs[1]));
hourimgs.push(new Box(351, 116, 92, 69, imgs[2]));
hourimgs.push(new Box(77, 226, 92, 69, imgs[3]));
hourimgs.push(new Box(422, 226, 92, 69, imgs[4]));
hourimgs.push(new Box(50, 336, 92, 69, imgs[5]));
hourimgs.push(new Box(447, 336, 92, 69, imgs[6]));
hourimgs.push(new Box(77, 446, 92, 69, imgs[7]));
hourimgs.push(new Box(422, 446, 92, 69, imgs[8]));
hourimgs.push(new Box(112, 557, 92, 69, imgs[9]));
hourimgs.push(new Box(232, 576, 92, 69, imgs[10]));
hourimgs.push(new Box(351, 557, 92, 69, imgs[11]));

// right clock
hourimgs.push(new Box(637, 75, 92, 69, imgs[12]));
hourimgs.push(new Box(513, 116, 92, 69, imgs[13]));
hourimgs.push(new Box(743, 116, 92, 69, imgs[14]));
hourimgs.push(new Box(766, 226, 92, 69, imgs[15]));
hourimgs.push(new Box(808, 336, 92, 69, imgs[16]));
hourimgs.push(new Box(766, 439, 92, 69, imgs[17]));
hourimgs.push(new Box(743, 541, 92, 69, imgs[18]));
hourimgs.push(new Box(637, 576, 92, 69, imgs[19]));
hourimgs.push(new Box(531, 541, 92, 69, imgs[20]));
}

function draw() {
// 	if (scene === "2") {
//   stopBox.show();
// } else {
//   stopBox.hide();
// }
	
  switch (scene) {
    case "1.1":
		  drawtitle();
      break;
    case "1.2":
		  drawdescription();   
      break;
    case "2":
		  drawclock();
      break;
	  case "3":
		  drawquestion();
  }
}

function drawtitle(){
	background(255);
	fill(0);
	textFont('Impact');
	textSize(50);
	text("@ 48hofsummer", width/2, height/2);

	let tw = textWidth("48hofsummer");
	drawArrowButton(840, height/2 - 5);
}

function drawdescription(){
	background(255);
	fill(0);
	textFont('Courier New');
	textSize(16);
	textLeading(20);
	push();
  rectMode(CENTER); // text box is positioned by its center
  text(
    "48hofsummer, the Instagram username of my art account, comes from my 2025 summer in Shanghai. I spent the first eight years of my life in Shanghai and the next ten in Singapore. Coming back every time reminds me again and again how distant I’ve grown to the place I’m from.\n\nIt feels like two versions of me coexist in two different places. It also feels like two versions exist simultaneously in one body.\n\nAs if a day has 48 hours split into two interconnected clocks.",
    width / 2, height / 2, // center of the canvas
    500, 400               // box width, box height
  );
  pop();
	
	drawArrowButton(width/2, height/2 + 160);
}

function drawquestion(){
	background(255);
	fill(0);
	textSize(20);
	push();
  rectMode(CENTER); // text box is positioned by its center
  text(
    "What does 48h look like for you?",
    width / 2, height / 2, // center of the canvas
    400, 300               // box width, box height
  );
  pop();
}

function drawclock() {
	background(255);
	fill(0);
	textSize(10);

	drawClockLabels(); 
	drawtext()
	drawtexttop()

	  //         cx   cy   hour min  sec
	drawHands(282, 359,  80, 110, 125); // left clock
	drawHands(658, 364,  80, 110, 125); // right clock

	 for (let i = 0; i < hourimgs.length; i++) {
    hourimgs[i].show(i === selected);
  }

 if (selected >= 0) {
	 drawInfo(descriptions[selected]);   // was descriptions[selected]();
	 hourimgs[selected].showEnlarged();
}
}

function drawInfo(info) {
  push();
  noStroke();
	textAlign(LEFT, TOP);

  // HOUR 
	fill(0, 90);  
	textFont('Impact'); 
  textSize(STYLE.title.size);
  textLeading(STYLE.title.leading);
	textAlign(LEFT, BOTTOM);
	text(info.title, PANEL_X, PANEL_Y + 9 - 150, PANEL_W, 150);
	textAlign(LEFT, TOP);

  // date + location
	fill(0); 
	textFont('Times New Roman'); 
  textSize(STYLE.meta.size);
  textStyle(STYLE.meta.style);
  text(info.date,  PANEL_X, STYLE.meta.y);
  text(info.place, PANEL_X, STYLE.meta.y + STYLE.meta.lineGap);

  // paragraph, wrapped to the picture's width
  textFont('Courier New');  
  textSize(STYLE.body.size);
  textStyle(STYLE.body.style);
  textLeading(STYLE.body.leading);
  text(info.body, PANEL_X, STYLE.body.y, PANEL_W, height - STYLE.body.y);

  pop();
}

function keyPressed() {
	
  if (scene === "1.1" && keyCode === 39) {
    scene = "1.2";
  } else if (scene === "1.2" && keyCode === 39) {
    scene = "2";
  } else if (scene === "2" && keyCode === 39) {
    scene = "3";
  } else if (scene === "3" && keyCode === 39) {
    scene = "1.1";
  } 

	if (scene === "3" && keyCode === 37) {
    scene = "2";
  } else if (scene === "2" && keyCode === 37) {
    scene = "1.2";
  } else if (scene === "1.2" && keyCode === 37) {
    scene = "1.1";
  } 

	if (scene !== "2") {
    resetClock();
  }

}

class Box {
  constructor(x, y, w, h, img) {
  this.x = x;
  this.y = y;
  this.w = w;
  this.h = h;
  this.img = img;
  this.clicked = false;    

  if (img) {
    this.gray = img.get();
    this.gray.filter(GRAY);
  }
}

  contains(px, py) {
    return px > this.x && px < this.x + this.w &&
           py > this.y && py < this.y + this.h;
  }

  show(isSelected) {
    fill(150);
    rect(this.x, this.y, this.w, this.h); // grey box 
    if (this.img) {
		let pic = (isSelected || this.clicked) ? this.gray : this.img;
		image(pic, this.x, this.y, this.w, this.h);
    }
  }

  // enlarged on side panel 
  showEnlarged() {
    fill(150);
    rect(PANEL_X, PANEL_Y, PANEL_W, PANEL_H);
    if (this.img) {
      image(this.img, PANEL_X, PANEL_Y, PANEL_W, PANEL_H);
    }
  }
}

function drawHands(cx, cy, hourLen, minLen, secLen) {
  let d = clockTime(); // was let d = new Date();
  let h = d.getHours() % 12;
  let m = d.getMinutes();
  let s = d.getSeconds();

  // smooth angles, 0 = 12 o'clock
  let secAngle = TWO_PI * s / 60;
  let minAngle = TWO_PI * (m + s / 60) / 60;
  let hourAngle = TWO_PI * (h + m / 60) / 12;

  push();
  translate(cx, cy);
  stroke(0);

  // Hour hand
  push();
  rotate(hourAngle);
  strokeWeight(9);
  line(0, 0, 0, -hourLen);
  pop();

  // Minute hand
  push();
  rotate(minAngle);
  strokeWeight(5);
  line(0, 0, 0, -minLen);
  pop();

  // Second hand
  push();
  rotate(secAngle);
  strokeWeight(2);
  line(0, 0, 0, -secLen);
  pop();

  // Centre dot
  noStroke();
  fill(0);
  circle(0, 0, 8);
  pop();
}

// only the text differs per box
let descriptions = [
  { title: "HOUR ONE",        date: "2013.8.25 ", place: "Shanghai, China",     body: "First day of elementary school! My elementary school held a sports day once a year, the entire school was split into four teams and I was on the red team! I am the fastest runner on the red team in my year so I get to run in the relay race. First years start and fifth years finish. I was only there until Grade 2 so I only got to run twice, but every time I had the baton I had my team in the lead. " },
  { title: "HOUR TWELVE",        date: "2014", place: "Shanghai, China",      body: "We had an allocated reading time at school. My favourite reads from then were: 笑猫日记，淘气包马小跳 and 寻宝记。I had the entire series at home and would reread my favourite ones multiple times when I was bored. I remember when my friend showed me her 笑猫日记 for the first time, I was surprised at how many characters there were inside each page being so used to picture books." },
  { title: "HOUR TWO",      date: "2014 ", place: "Shanghai, China", body: "I grew up with a twin sister who is also my best friend. We used to love Pizza Hut as a kid because of their amazing lasagna that would come sizzling hot inside this white oval porcelain bowl. After a day of activities on the weekend, usually at one of those really massive indoor playgrounds, we would be at Pizza Hut for dinner. There was also this cafe called 番茄主义 that we really loved near Shanghai Children’s Museum." },
  { title: "HOUR ELEVEN",       date: "2013", place: "Shanghai, China",     body: "We had these open days in school where parents were invited inside the classrooms to sit in on our lessons and also participate in collaborative activities with their kids. I don’t remember this one specifically but my mom keeps reminding me of this other time when me and one of my classmate started arguing in the middle of Chinese class because we both wanted the same role to read aloud in the passage. " },
  { title: "HOUR THREE / TWENTY-THREE",       date: "2016 - 2025", place: "Singapore",      body: "The most beautiful cycle route in Singapore has to be from East Coast Park to Marina Bay Sands. I have done this route with my family and friends multiple times, and this stretch right before Marina Barrage is definitely the highlight! You get to see the best of Singapore all together. " },
  { title: "HOUR TEN",        date: "2010 - present", place: "Shanghai, China", body: "奶提子。The greatest 雪糕 of all time. My go to convenience store purchase every summer and every other season. I’ve never been able to find them anywhere else outside China so they’re one of the core memories of my childhood in Shanghai. Every time I have to write about my childhood in school, they will for sure appear in my writing. " },
  { title: "HOUR FOUR / TWENTY-TWO",      date: "2017", place: "Singapore",     body: "Right before going on an excursion to Malaysia! I remember these excursions once a year as really fun and challenging times that allowed me to bond with my friends. There were always some intensive physical activities like raft building or hiking in the mountains. But I think for this year specifically, it was really transformative because I had to fight cockroaches in my hotel room bathroom with my flip flops because my friends were even more scared than me.  " },
  { title: "HOUR NINE",      date: "2023", place: "Shanghai, China",      body: "振鼎鸡, a really popular local chain for white cut chicken in Shanghai. This was one of my dad’s go to, but I actually don’t remember having it at all as a kid. Recently when I went back in the summer I’ve had it a few times and it just reminds me of the Hainanese chicken rice in Singapore. " },
  { title: "HOUR FIVE / TWENTY-ONE",       date: "2015", place: "Singapore", body: "New beginning in Singapore! Going to an international school here meant friends were often on the move due to parents' work. At 10 years old, it became the norm to me that a new school year meant new friendships, and the end of a year meant tears and goodbyes no matter how much I wanted everything to stay the same. I became a very shy kid too in this unfamiliar and constantly changing environment." },
  { title: "HOUR EIGHT",        date: "2014", place: "Shanghai, China",     body: "To me, nothing captures the essence of Shanghai summers better than the 梧桐 trees. I feel like they’re everywhere in the city, and also the first thing that comes to mind when I think of Shanghai. These trees lined the sidewalks and streets outside my house, I remember I always thought the texture of the bark looked like peeling paint. " },
  { title: "HOUR SEVEN",     date: "2014", place: "Shanghai, China",      body: "I wouldn’t call myself a STEM kid but I remember I loved playing with Legos, and the feeling of achievement and success after finishing each one. Me and my sister always worked on a set together, but the most difficult one was definitely a red race car I built alone with some help from my dad. " },
  { title: "HOUR SIX",     date: "2015", place: "Shanghai, China", body: "Saying goodbye to my friends was probably pretty sad and hard for little me. Although I remember feeling more excited about the unknown than sadness from moving away. There is this vague memory of me and my best friend sitting on a bench at lunch break in silence after I told her the news. This was the first time I said goodbye, but it became one of many many more after I moved to Singapore. " },
  { title: "HOUR THIRTEEN",   date: "2022", place: "Singapore",     body: "One thing I love about growing up in Singapore is its cultural diversity, where we celebrate different cultural occasions at school. This was around Hari Raya Puasa, celebrating the end of Ramadan. I remember we were on exam leaves back then and we took this during our lunch break in between our study sessions in the library. " },
  { title: "HOUR TWENTY-FOUR",   date: "2018 - 2025 ", place: "Singapore",      body: "Starting middle school, the school curriculum offered First Chinese Language as a subject and my parents switched me over from French. From day one in Chinese class since moving to Singapore, it has been a struggle and challenge. Although I can speak it fluently, writing and reading in an academic context is a lot different and it only became harder in high school. I’m grateful now for all those years of struggle because it allows me to maintain connections with my roots. " },
  { title: "HOUR FOURTEEN",    date: "2021 - 2025", place: "Singapore", body: "Gyg has been me and my friend’s go to post exam meals/celebrations since high school. There is one that's a few bus stops away from campus, and it would be crowded with kids from my school. We always sat outdoors, where it was quieter, and would yap non stop for at least an hour after finishing our food. " },
  { title: "HOUR FIFTEEN",    date: "2024", place: "Singapore",     body: "I always loved hiking but because Singapore is a tiny island with barely any elevation, I always end up either climbing Bukit Timah hill, at MacRitchie Reservoir, or doing the trek from one to the other. I have done it so many times now I feel like I know the trail by heart, specifically where I will encounter monkeys in the middle of the path. " },
  { title: "HOUR SIXTEEN",  date: "2023 - 2024", place: "Singapore",      body: "I used to have this red hydroflask that I love, but I lost it at school a day before winter break in Grade 12. I still think it’s the best water bottle I’ve ever owned and I still miss it dearly whenever I scroll past photos with it. I really really love this red colour. " },
  { title: "HOUR SEVENTEEN",   date: "2026", place: "Singapore", body: "Singapore has these beautiful shophouses which I learned about on a field trip in elementary school. They have a long cultural history dating back to when it was still a trading port under Stamford Raffles. There are many areas within Singapore that have these shophouses, but my favourite one is definitely Tanjong Pagar (not featured in the photo above), because it has a lot of lovely cafes and restaurants. " },
  { title: "HOUR EIGHTEEN",   date: "2024", place: "Singapore",     body: "Being part of the string orchestra was quite a significant part of my middle and high school experience. I played the violin while my sister played the cello. We played in the same orchestra starting in high school (she was more advanced than me before), and one of the most memorable concerts we performed in was the Opus at the Esplanade, Singapore’s national performing arts center and a famous landmark. " },
  { title: "HOUR NINETEEN",     date: "2023", place: "Singapore",      body: "There is this street called Haji Lane in Singapore, before it went viral and became packed with tourists, it was this trendy area filled with a good balance of thrift stores, vintage shops, and photobooths. It was one of my favourite places to hangout before but now the entire street is just photobooths, souvenir shops, and overpriced cafes. " },
  { title: "HOUR TWENTY", date: "2024",  place: "Singapore", body: "Ever since Rico the golden retriever joined the counselling team at my school, regular visits to the wellness center became part of my weekly routine. During my free period and lunch break on Thursdays, I would often be in the lovely company of Rico, and it was one reason that got me through hell term (the first semester of G12 known for its overwhelming amount of IB deadlines and college applications) " }
];

function mousePressed() {

	if ((scene === "1.1" || scene === "1.2") && arrowBtn &&
      mouseX > arrowBtn.x && mouseX < arrowBtn.x + arrowBtn.w &&
      mouseY > arrowBtn.y && mouseY < arrowBtn.y + arrowBtn.h) {
    goNext();
    return;
  }
	
  if (scene !== "2") return;
	
	let clickedPhoto = false;
	
	for (let h of hourimgs) {
    if (
      mouseX >= h.x && mouseX <= h.x + h.w &&
      mouseY >= h.y && mouseY <= h.y + h.h
    ) {
      clickedPhoto = true;
      break;
    }
  }

  // Only pause/resume when clicking outside photos
  if (!clickedPhoto) {
    frozen = frozen ? null : new Date();
  }

  for (let i = 0; i < hourimgs.length; i++) {
    if (hourimgs[i].contains(mouseX, mouseY)) {
      hourimgs[i].clicked = true;               
      selected = (selected === i) ? -1 : i;
      return;
    }
  }
  //selected = -1; 
}

function clockTime() {
   if (scene === "2" && mouseIsPressed && !isMouseOverPhoto()) {
    return frozen || (frozen = new Date());
  } else {
    frozen = null;
    return new Date();
  }
}

function isMouseOverPhoto() {
  for (let h of hourimgs) {
    if (
      mouseX >= h.x && mouseX <= h.x + h.w &&
      mouseY >= h.y && mouseY <= h.y + h.h
    ) {
      return true;
    }
  }
  return false;
}

function resetClock() {
  for (let h of hourimgs) {
    h.clicked = false;
  }
  //selected = -1;   // also closes the side panel
}

function drawClockLabels() {
  push();
  noStroke();
  fill(0, 40);                       
  textFont('Impact');
  textStyle(STYLE.title.style);
  textSize(110);
  textAlign(CENTER, CENTER);
  text("SH", 282, 359);             
  text("SG", 658, 364);           
  pop();
}

function startMusic() {
  if (!musicStarted) {
    music.loop();      // plays the whole track and repeats when it ends
    musicStarted = true;
  }
}

function drawtext() {
  push();
  noStroke();
  fill(0);
  textFont('Courier New');          // same font as the body text
  textSize(STYLE.body.size);
  textStyle(STYLE.body.style);
  textAlign(CENTER, TOP);
  text("long press on canvas to pause the clock", 475, 673);
  pop();
}

function drawtexttop() {
  push();
  noStroke();
  fill(0);
  textFont('Courier New');          // same font as the body text
  textSize(STYLE.body.size);
  textStyle(STYLE.body.style);
  textAlign(CENTER, TOP);
  text("click on images to explore further", 475, 40);
  pop();
}

function drawArrowButton(x, y) {
  push();
  textFont('Courier New');           // body font
  textSize(40);
  textStyle(STYLE.body.style);
  textAlign(CENTER, CENTER);
  noStroke();

  // clickable area a little bigger than the arrow itself
  arrowBtn = { x: x - 25, y: y - 20, w: 50, h: 40 };
  let hover = mouseX > arrowBtn.x && mouseX < arrowBtn.x + arrowBtn.w &&
              mouseY > arrowBtn.y && mouseY < arrowBtn.y + arrowBtn.h;

  if (hover) cursor(HAND);
  fill(hover ? 0 : 90);              // darkens on hover
  text("→", x, y);
  pop();
}

function goNext() {
  if (scene === "1.1") scene = "1.2";
  else if (scene === "1.2") scene = "2";
}