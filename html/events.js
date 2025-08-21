//way 1
//function changetext(){
    //document.getElementById('msg').innerHTML="u clicked the button";
    //document.getElementById('msg').style.color="red";
//}


//scalable way
//let msg=document.getElementById('msg');
//let colorInput = document.getElementById('colorInput');

//function changetext(){
  //  let chosenColor = colorInput.value;
    //msg.innerHTML="you clicked the button";
    //msg.style.color=chosenColor;
//}

//document.getElementById("myInput").addEventListener('keyup', function() {
  //  document.getElementById("output").innerHtml = this.Value;
//});

// events.js
//document.getElementById("myInput").addEventListener("input", function () {
  //  document.getElementById("output").innerHTML = this.value;
//});

document.getElementById("box")
.addEventListener('mouseover',function(){
    this.style.background="green";
});

document.getElementById("box")
.addEventListener('mouseout',function(){
    this.style.background="blue";

});

document.getElementById("text")
.addEventListener("dblclick",function(){
    this.style.color="white";
    this.style.backgroundColor="pink";
});

document.getElementById("email")
.addEventListener("focus",function(){
    this.style.border ="2px solid blue";
});

document.getElementById("email")
.addEventListener("blur",function(){
    this.style.border ="4px solid gray";
});