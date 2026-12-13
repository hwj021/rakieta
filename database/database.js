/* RAKIETA ZERO – plik główny bazy danych
   Każde pytanie ma własny plik: database/question<numer>.js
   Plik pytania wywołuje registerQuestion(numer,{e:emoji,q:treść,d:[odpowiedzi]}).

   JAK DODAĆ NOWE PYTANIE:
   1. Skopiuj dowolny plik questionN.js i nazwij go kolejnym numerem (np. question51.js).
   2. Zmień numer w registerQuestion(...) – ma być taki sam jak numer pliku (każde ID musi być unikalne), emoji (e), treść (q) i listę odpowiedzi (d).
   3. Dodaj ten numer do listy QUESTIONS poniżej.
   JAK USUNĄĆ PYTANIE: usuń jego numer z listy QUESTIONS (plik może zostać).

   Opcjonalne flagi w pytaniu:
   excludeBig:true  – pomija odpowiedzi, które są w pytaniu z flagą bigCities
   bigCities:true   – oznacza pytanie o duże miasta (używane do filtrowania powyżej) */

var QUESTIONS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110];

var CATS=[];
function registerQuestion(n,c){c.id=n;CATS.push(c)}

/* Ładowanie plików (kolejność zachowana, działa także z file://) */
(function(){
var s=document.currentScript,base=(s&&s.src?s.src:"").replace(/[^\/]*$/,""),h='<script src="'+base+'destinations.js"><\/script>';
QUESTIONS.forEach(function(n){h+='<script src="'+base+'question'+n+'.js"><\/script>'});
document.write(h)})();
