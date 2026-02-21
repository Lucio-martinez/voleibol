//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=1; attempts=0; attemptsMax=1;
var score=0; scoreMax=1; scoreInc=1; scoreDec=1;
var typeGame=0;
var tiTime=false;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=false;
var tiAttempts=false;
var tiScore=false;
var startTime; var tiAudio=false;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fDefs="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk=""; messageTime=""; messageError=""; messageErrorG=""; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="aW5kZXg="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var col=0; row=0; writeDir=0;
var cw=[["Uw==","QQ==","UQ==","VQ==","RQ==","Og==","Qw==","QQ==","Tg==","Qw==","SA==","QQ=="],["Og==","Ug==","RQ==","Qw==","RQ==","UA==","Qw==","SQ==","Tw==","Tg==","Og==","Og=="],["TA==","Og==","Qg==","TA==","Tw==","UQ==","VQ==","RQ==","Tw==","Og==","Qw==","Og=="],["SQ==","Og==","Og==","Og==","Og==","Og==","Og==","Og==","Og==","Og==","Tw==","Og=="],["Qg==","Og==","Ug==","Og==","Og==","Uw==","RQ==","VA==","Og==","Og==","TA==","Og=="],["RQ==","Og==","RQ==","Og==","QQ==","Og==","Og==","Og==","Og==","Og==","Tw==","Og=="],["Ug==","Og==","Qw==","Og==","Tg==","Og==","Og==","Ug==","Og==","Og==","Qw==","Og=="],["Tw==","Og==","RQ==","Og==","VA==","Og==","Og==","RQ==","Og==","Og==","QQ==","Og=="],["Og==","Og==","UA==","Og==","RQ==","Og==","Og==","TQ==","Og==","Og==","Qw==","Og=="],["Ug==","Og==","Qw==","Og==","Tg==","Og==","Og==","QQ==","Og==","Og==","SQ==","Og=="],["RQ==","Og==","SQ==","Og==","QQ==","Og==","Og==","VA==","Og==","Og==","Tw==","Og=="],["RA==","Og==","Tw==","Og==","Og==","Og==","Og==","RQ==","Og==","Og==","Tg==","Og=="],["Og==","Og==","Tg==","Og==","Og==","Og==","Og==","Og==","Og==","Og==","Og==","Og=="]];
var x1=[1,7,2,3,6,1,1,3,5,8,11];
var y1=[1,1,2,3,5,3,10,5,6,7,3];
var x2=[5,12,10,9,8,1,1,3,5,8,11];
var y2=[1,1,2,3,5,8,12,13,11,12,12];
var imaCW=["","","","","","","","","","",""];
var audioCW=["","","","","","","","","","",""];
var defCW=["Golpe con el que se inicia el juego desde la línea final.","Espacio rectangular donde se juega el partido.","Acción de controlar el balón después del saque del equipo contrario.","Acción defensiva que se realiza en la red para impedir el ataque del equipo contrario.","Cada una de las partes en que se divide un partido de voleibol.","Jugador especializado en defensa que usa uniforme diferente.","Elemento que divide el terreno de juego en dos partes iguales.","Acción de controlar el balón después del saque del equipo contrario.","Es una varilla flexible colocada verticalmente en cada extremo de la red.","Golpe ofensivo fuerte que se realiza cerca de la red con intención de anotar.","Pase alto que prepara el balón para el remate."];
var altCW=["","","","","","","","","","",""];
var colNum=12;
var rowNum=13;
