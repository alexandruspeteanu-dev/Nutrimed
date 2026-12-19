(function(){
'use strict';
var KEY='masa-pe-buget-v1';
var LF='Legume și fructe',LO='Lactate și ouă',CP='Carne și pește',CM='Cămară';
var CATS=[LF,LO,CP,CM];
var MEALS=[{k:'b',n:'Mic dejun'},{k:'s',n:'Gustare'},{k:'l',n:'Prânz'},{k:'t',n:'Gustare'},{k:'d',n:'Cină'}];
var RESTR=[['veg','Vegetarian'],['vegan','Vegan'],['gluten','Fără gluten'],['lact','Fără lactoză'],['ou','Fără ouă'],['porc','Fără porc'],['peste','Fără pește'],['nuci','Fără nuci']];
var HOL={};
var BAN={veg:['meat','fish'],vegan:['meat','fish','dairy','egg','honey'],gluten:['gluten'],lact:['dairy'],ou:['egg'],porc:['pork'],peste:['fish'],nuci:['nuts']};
var PANTRY=['ulei','ceapa','usturoi','orez','paste','malai','ovaz','passata'];

