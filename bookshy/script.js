//selecting popup-box,popup-overlay,button

var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup")

addpopupbutton.addEventListener("click",function(){
    popupbox.style.display="block"
    popupoverlay.style.display="block"
  
})
 var cancelpopup=document.getElementById("cancel-popup")
 cancelpopup.addEventListener("click",function(event) {
    event.preventDefault()
   popupbox.style.display="none"
    popupoverlay.style.display="none"
  
})

//select container,add-book,book title,book athour,book descritoin
 var container=document.querySelector(".container")
 var addbook=document.getElementById("add-book")
 var booktitle=document.getElementById("book-title-input")
 var bookauthorinput=document.getElementById("book-author-input")
 var bookaa=document.getElementById("book-description")

 addbook.addEventListener("click" ,function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
    <h5>${bookauthorinput.value}</h5>
    <P>${bookaa.value}</P>
     <button onclick="deleteitem(event)">Delete</button>
     </div>`
   
       
    container.append(div)
    popupbox.style.display="none"
    popupoverlay.style.display="none"
  

 })
 function deleteitem(event){
    event.target.parentElement.remove()
 }
    
