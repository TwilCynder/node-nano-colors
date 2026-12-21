//@ts-check

import { addFormats, format, formats, singleFormatFunctionsFactory } from "../main.js"

const str = "Hello world !"

console.log(format(str, "bcyan")); 

const {red, green} = singleFormatFunctionsFactory();
console.log(red(str), green(str));

const {yellow, imaginaryColor} = singleFormatFunctionsFactory("yellow", "imaginaryColor");
console.log(yellow(str), imaginaryColor);

console.log(`This text is red (${formats(str, "bred")}) and this one is blue and underlined (${formats(str, "cyan", "underline")})`);

addFormats({imaginaryColor: "31"})//now it's real;
console.log(format(str, "imaginaryColor"), singleFormatFunctionsFactory("imaginaryColor")["imaginaryColor"]);