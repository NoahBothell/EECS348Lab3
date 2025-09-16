function updatePractice2(){
    var red = document.getElementById("Red").value;
    var blue = document.getElementById("Blue").value;
    var green = document.getElementById("Green").value;
    var wid = document.getElementById("textWidth").value;
    document.getElementById("image").style.color = `rgb(${red}, ${green}, ${blue})`;
    document.getElementById("image").style.fontSize = `${wid}px`;
}
