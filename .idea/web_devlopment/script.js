let box2 = document.getElementById("box2");
box2.addEventListener("mouseenter", function() {
    box2.style.backgroundColor = "blue";
    
});
document.getElementById("box2").style.backgroundColor = "red";
box2.addEventListener("mouseleave", function() {
    box2.style.backgroundColor = "red";
});
