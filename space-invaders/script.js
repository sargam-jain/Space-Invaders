let tileSize = 32;
let row = 16;
let col = 16;
let boardWidth = tileSize * col;
let boardHeight = tileSize * row;
let context; 
let board; 

let shipX = tileSize * col/2 - tileSize;
let shipY = tileSize * row - tileSize*2;
let shipHeight = tileSize;
let shipWidth = tileSize*2;

let alienArray = [];
let alienWidth = tileSize * 2;
let alienHeight = tileSize;
let alienX = tileSize;
let alienY = tileSize;
let alienImg;

let alienRows = 2;
let alienColumns = 3;
let alienCount = 0;
let alienVelocityX = 1;

let shipImg;

let ship = {
    x: shipX,
    y: shipY,
    height: shipHeight,
    width: shipWidth,
}
let shipVelocityX = tileSize;

let bulletArray = [];
let bulletVelocityY = -10;

let score = 0;
let gameOver = false;

window.onload = function(){
 board = document.getElementById("board");
board.width = boardWidth;
board.height = boardHeight;
context = board.getContext("2d");


shipImg = new Image();
shipImg.src ="ship.png";


alienImg = new Image();
alienImg.src = "alien.png";
createAliens();



requestAnimationFrame(update);
document.addEventListener("keydown",moveShip);
this.addEventListener("keyup",shoot);

}

function update(){

    if(gameOver){
        return;
    }
    requestAnimationFrame(update);
    context.clearRect(0,0,board.width,board.height); 

    context.drawImage(shipImg,ship.x,ship.y,ship.width,ship.height);

    for(let i=0;i<alienArray.length;i++){
       let alien = alienArray[i];
       if(alien.alive){
        alien.x += alienVelocityX;
        if(alien.x + alien.width >= board.width || alien.x <= 0){
            alienVelocityX *= -1;
            alien.x += alienVelocityX * 2;
            for(j=0;j<alienArray.length;j++){
                alienArray[j].y += alienHeight;
            }
        } 
        context.drawImage(alienImg,alien.x,alien.y,alien.width,alien.height);
        if(alien.y >= ship.y){
            gameOver = true;
        }
       }
       
    }

    for(let i=0;i<bulletArray.length;i++){
        let bullet = bulletArray[i];
        bullet.y += bulletVelocityY;
        context.fillStyle = "white";
        context.fillRect(bullet.x,bullet.y,bullet.width,bullet.height);
    
    

    for(let j=0;j< alienArray.length;j++){
        let alien = alienArray[j];
        if(!bullet.used && alien.alive && detectCollisions(bullet,alien)){
            bullet.used = true;
            alien.alive = false;
            alienCount --;
            score += 100;
        }
    }
}
    while(bulletArray.length > 0 && (bulletArray[0].used || bulletArray[0].y < 0)){
        bulletArray.shift();

    }

    if(alienCount == 0){
        alienColumns = Math.min(alienColumns + 1, boardWidth/2 -2);
        alienRows = Math.min(alienRows + 1, boardHeight - 4);
        alienVelocityX += 0.2;
        alienArray = [];
        bulletArray = [];
        createAliens();
    }
    context.fillStyle="white";
    context.font="16px courier";
    context.fillText(score,5,20);

}

function moveShip(e){
    if(gameOver){
        return;
    }
    if(e.code == "ArrowLeft" && ship.x - shipVelocityX >= 0){
        ship.x -= shipVelocityX;
    }
    else if(e.code == "ArrowRight" && ship.x + shipVelocityX + ship.width <= board.width){
        ship.x += shipVelocityX;
    }
}

function createAliens(){
    for(let c=0; c<alienColumns;c++){
        for(let r=0; r<alienRows; r++){
            let alien = {
                img: alienImg,
                x: alienX + c*alienWidth,
                y: alienY + r*alienHeight,
                width:alienWidth,
                height:alienHeight,
                alive:true
            }
            alienArray.push(alien);
        }
    }
    alienCount = alienArray.length;
    
}

function shoot(e){
    if(gameOver){
        return;
    }
    if(e.code == "Space"){
    let bullet = {
        x: ship.x + shipWidth * 15/32,
        y: ship.y,
        width: tileSize/8,
        height: tileSize/2,
        used:false
    }
    bulletArray.push(bullet);
    }
}

function detectCollisions(a,b){
   return a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y;
}