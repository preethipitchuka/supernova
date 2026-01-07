// // console.log("hello world")
// const para=document.getElementById("para")
// console.log(para)
// para.style.background="red"
//  const container=document.getElementsByClassName("container");
//  console.log(container)
//  container[0].style.background="red"
//  container[1].style.background="blue"
// const btn=document.getElementsByTagName("button");
// btn[0].style.background="green"
// btn[0].style.background="red"
// document.querySelector(".container").Style.background="red"
// document.querySelector("button").Style.background="red"
// const container=document.querySelectorAll(".container");
// console.log(container)
// container.forEach((item)=>{
//     item.style.background="red"
// })

// const textVisible=document.getElementById("textVisible")
// textVisible.textcontent='this is visible text'
// const innerText=document.querySelector('#innerText')
// innerText.innerHTML="<p>this is the inner html text </p>"
// const innerText=document.querySelector("#innerText")
// innerText.innerHTML=`<h1> this is inner text</h1>
//         <p> this is bhanu favourite imAGE </p>
//         <img src=".././images.png" alt="></img>`

// const mainCard=document.getElementById("mainCard")
// const card=document.createElement('div')
// card.setAttribute('class','cardata')

// card.innerHTML="<h1> this is the append data </h1>"

// mainCard.appendChild(card)

const alertBtn=document.getElementById("alertBtn")
addEventListener('dblclick',()=>{
    const name="adam"
    alert(`hello,${name}`)
})