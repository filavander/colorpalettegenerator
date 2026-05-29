const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

generateBtn.addEventListener('click',generatePalette);
function generatePalette(){
    const colors = [];
    for (let i = 0 ; i < 5; i++){
        colors.push(generateRandomColor())
    }
    updatePalleteDisplay(colors);
    //console.log(colors);
}
function generateRandomColor(){
    const letters = "0123456789ABCDEF";
    let color = "#";
    for(let i = 0; i < 6; i++){
        // color += randomLetter();
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}
function updatePalleteDisplay(colors){
    const colorBoxes = document.querySelectorAll(".color-box");
    const arrayColorBoxes = Array.from(colorBoxes);
    arrayColorBoxes.forEach((box,index) => {
        const colorDiv = box.querySelector(".color");
        colorDiv.style.backgroundColor = colors[index];
        const hexValue = box.querySelector(".hex-value");
        hexValue.textContent = colors[index];
    });
}
paletteContainer.addEventListener('click',(event)=>{copyColor(event)});
function copyColor(event){
    const target = event.target;
    if(target.classList.contains("copy-btn")){
        const hexValue = target.previousElementSibling.textContent;
        console.log(hexValue);
        navigator.clipboard.writeText(hexValue)
        .then(()=>{
            showCopySuccess(target);
        })
        .catch((err)=>{
            console.log(`Copy error: ${err}`);
        });
    }else if(target.classList.contains("color")){
        const hexValue = target.nextElementSibling.querySelector(".hex-value").textContent;
        navigator.clipboard.writeText(hexValue)
        .then(()=>{
            showCopySuccess(target.nextElementSibling.querySelector(".copy-btn"));
        })
        .catch((err)=>{
            console.log(`Copy error: ${err}`);
        });
        console.log(`${hexValue}`);
    }
}
function showCopySuccess(target){
    target.classList.remove("far","fa-copy");
    target.classList.add("fas","fa-check");
    setTimeout(()=>{
        target.classList.remove("fas","fa-check");
        target.classList.add("far","fa-copy");
    },1000);
}


