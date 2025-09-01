// const {frutas,dinero}=require(`./modules/frutas.js`)
// const cowsay = require("cowsay");

// frutas.forEach((fruta) => {
// console.count(fruta);
// });

// console.log(dinero)

// console.log(cowsay.say({
//     text : "I'm a moooodule",
//     e : "oO",
//     T : "U "
// }));


// const http=require("http")


// const port =3000; //process.env.PORT;

// const server=http.createServer((req,resp)=>{

//     resp.statusCode = 200;
//     resp.setHeader("Content-Type", "text/html");
//     resp.end("<h1>Hello, Wooooorld!</h1>");
// })

// server.listen(port,()=>{
//     console.log("Escuchando el server")
// })


// import express from 'express' esto no sirve en node las importacionjes se hacen con require

const express=require("express")
const app=express()
app.set("view engine", "ejs");
app.set("views", __dirname + "/views"); 

app.use(express.static(__dirname + "/public"));



app.get('/',(req,resp)=>{
    resp.render('index',{titulo:"Titulo dinámico"})
});
app.get('/otro',(req,resp)=>{
    resp.render('otro',{titulo:"Titulo desde otro"})
});
app.listen(3000,()=>{
    console.log("Escuchando el puerto 3000")
})