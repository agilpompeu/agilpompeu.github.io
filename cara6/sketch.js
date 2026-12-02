function setup() {
  createCanvas(600, 600);//crea un área de dibuix de 600 píxels quadrats. 600 píxels d'ample i 600 pixels d'alçada, canvas és área de dibuix. Setup és la confuguració o característiques del nostre codí
   mic = new p5.AudioIn(0);

  // start the Audio Input.
  // By default, it does not .connect() (to the computer speakers)
  mic.start();
}

function draw() {//draw significa dibuixar
  background(220);//fons de color gris, és de color gris perqué hi ha un número entre 0 i 255 i el 0 és negre i el 255 és blanc
   let canviGran=random(0,255);
  let canvisuau=noise(0.001*frameCount)*25;
   let canvisuau2=noise(0.001*frameCount+10000)*127;
  let tremolor=random(50)
  background(canviGran);//fons de color gris, és de color gris perqué hi ha un número entre 0 i 255 i el 0 és negre i el 255 és blanc
  print(canvisuau);
  print(canviGran)
  strokeWeight(canvisuau);
   let canvigran = sin(frameCount*0.05)*20;//genera números de 20 a -20 sense parar i ordenat
  let canvimitja = sin(frameCount*0.05)*15;//genera números des de 15 a -15 sense parar i ordenats
  let canvipetit = sin(frameCount*0.05)*8;//genera números des de 8 a -8 sense parar i ordenats
  let canvimoltgran = sin(frameCount*0.05)*200;//genera números entre 127 a -127 sense parar i ordenats
  let canvimoltpetit = sin(frameCount*0.05)*4;//genera números entre 4 a -4 sense parar i ordenats
   print("Canvi gran: "+canvigran);
   print("Canvi petit: "+canvipetit);
   print("mouseX: "+mouseX)
  print("mouseY  "+mouseY)
 let vol = mic.getLevel();
  let h = map(vol, 0, 1, 0, 200);
  print(h);
  strokeWeight(2);
  fill(198+canvipetit,250-canvigran,25-mouseY);//fill és omplir de color el que hi ha a continuació en aquest cas el·lipses. El primer número és el nivell de vermellor(R:red, el segon número és el nivell de verdor(G:green) i el tercer número és el nivell de blavor(B:blue). Podem fer 255x255x255:16.700.000 de colors diferents. He de posar el color que vulgui als ull i a la caraaa canviant els 3 números, buscant a google colors RGB
ellipse(mouseX+canvisuau,mouseY+canvisuau+tremolor,mouseX+canvisuau,mouseY+canvisuau+tremolor);//És la cara sencera. El primer número significa la posició X (horizontal) del centre de la el·lipse. El segon número significa la posició Y (vertical) del centre de la el·ipse. El tercer número significa l'amplada de la el·lipse pixels i el quart l'alçada de la el·lipse. Sempre els números són pixels contats des de la cantonada superior equerra, és a dir el punt 0,0 es troba diferent que a matemàtiques (cantonada inferior esquerra)
  fill(23-mouseY/6,115+mouseX,220-mouseY/7);//color dels ulls
  ellipse(mouseX+50,mouseY-50,100+canvimitja,47+canvisuau);//és l'ull dret perquè és 350 de X al centre
  ellipse(mouseX-50,mouseY-50,100+canvimitja,47+canvisuau);//és l'ull esquerre perquè és 250 píxels de X al centre
  fill(0)//és el color de la boca i és negre perquè és 0
  arc(mouseX,mouseY+40+h,115,30+h,0,PI);//boca
  fill(255,255,255);
  ellipse(mouseX-65,mouseY-58,8,8);
  fill(0)
  ellipse(mouseX+50,mouseY-50,40+canvigran,40);
  ellipse(mouseX-50,mouseY-50,40+canvipetit,40);
  fill(255,255,255);
  ellipse(mouseX-50,mouseY-50,12,12);
  ellipse(mouseX+50,mouseY-50,12,12);
  fill(255,255);
  ellipse(mouseX+65,mouseY-58,8,8);
  ellipse(mouseX-65,mouseY-58,8,8);
  noFill();55,
   arc(mouseX+50,mouseY-75,80,30,PI,0);//cella esquera
  noFill();//no omplis de color la cella
   arc(mouseX-50,mouseY-75,80,30,PI,0);//cella dreta
  strokeWeight(4);
  line(mouseX+70,mouseY+70,mouseX+110,mouseY+10);//els dos primers numeros són X i Y
  line(mouseX-110,mouseY+10,mouseX-70,mouseY+70);
  fill(255,255,25)
 ellipse(mouseX+20,mouseY+5,8,8);
  ellipse(mouseX-20,mouseY+5,8,8);
  noFill();
  ellipse(mouseX,mouseY+5+tremolor,90,40+tremolor);
}
