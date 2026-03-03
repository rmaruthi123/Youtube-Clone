// console.log("hello");
// alert("appana clg");
// console.dir(document.body);
// console.log(document.body);
// let h=document.getElementById("heading");
// console.dir(h);
// let ele=document.querySelector(".heading");
// console.dir(ele);
// //console.log(ele);
// let ele1=document.querySelectorAll(".heading");
// console.dir(ele1);
// let button=document.querySelector("myid");
// console.dir(myid);
// // let para=document.querySelectorAll("p");
// console.dir(para);
// let divv=document.querySelectorAll("div");
// console.dir(divv);
// console.log(document.body.innerText);
// let div=document.querySelector("#h2tag");
// h2tag.innerText+=" Mbu";
// console.dir(div);
//let idx=1;

// let divbox=document.querySelector("#box");

// console.log(divbox.style);
// let newhead=document.createElement("h2");
// newhead.innerHTML="<i>Hi iam new </i>";
// // console.log(newhead);
// let divv=document.querySelector("div");
// divv.appendChild;
// //  divv.prepend(newbtn);
// divv.before(newhead);
// // document.querySelector("p").remove();
// // divv.after(newbtn);

// task1
// let newbtn=document.createElement("button");
// newbtn.innerText="Click Me!";
// let bod=document.querySelector("body");
// bod.prepend(newbtn);
// newbtn.style.backgroundColor="black";
// newbtn.style.color="white";

// task 2
// let p1=document.querySelector("p");
// let but1=document.querySelector("#mybutton");
// but1.onclick=(e)=>{
//   console.log(e.target);
//   console.log(e.clientX,e.clientY);
// //   console.log("but1 is clicked");
// // }

// but1.addEventListener("click",()=>{
//     console.log("button1 was clicked");
// });
// but1.addEventListener("click",()=>{
//     console.log("button2 was clicked");
// });
// const handler3=()=>{
//     console.log("button3 was clicked");};


// but1.addEventListener("click",handler3);


// but1.addEventListener("click",()=>{
//     console.log("button4 was clicked");
// });
// but1.removeEventListener("click",handler3);
// let btn2=document.querySelector("#mybtn2");
// btn2.ondblclick=()=>{
//   console.log("but2 is clicked twice");
// }
// let divtag=document.querySelector("div");
// divtag.onmouseup=()=>{
//     console.log('you are inside div');}


let currMode="light";
let modebt=document.querySelector("#mode");
let bgc=document.querySelector("body");
modebt.addEventListener("click",()=>{
    if(currMode=="light"){
        currMode="dark";
       bgc.setAttribute("class","dark");
    }else{
        currMode="light";
         bgc.setAttribute("class","light");
    }
    console.log(currMode);
});