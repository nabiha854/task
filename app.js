function clik(){
    let lower=document.getElementById("input").value.toLowerCase();
    let lowerCall=document.getElementById("lower")
    lowerCall.innerHTML=`<h3>Your changing Case here:<br></h3><span>${lower}</span>`
}

function clik1(){
    let convertUpper=document.getElementById("input1").value.toUpperCase();
    let upper=document.getElementById("upper")
    upper.innerHTML=`<h3>Your changing Case here:</h3> <span>${convertUpper}</span>`

}
function clik2(){
    let convertCaptal=document.getElementById("input2").value.toUpperCase();
    let arr =convertCaptal.split(" ");
    console.log(arr);
    let arr1=[];
    for(i=0; i < arr.length; i++){
    arr1.push(arr[i][0].toUpperCase() + arr[i].slice(1).toLowerCase());
    let final = arr1.join(" ")
    let captalize=document.getElementById("capital")
    captalize.innerHTML=`<h3>Your changing Case here:</h3> <span>${final}</span>`}

}
function clik3(){
    let userBold=document.getElementById("input3").value;
    let bold=document.getElementById("bold")
    bold.innerHTML=`<h3>Your changing Style here:<br></h3><strong>${userBold}</strong>`
}

function clik4(){
    let userItalic=document.getElementById("input4").value;
    let italic=document.getElementById("italic")
    italic.innerHTML=`<h3>Your changing Style here:</h3> <em>${userItalic}</em>`

}
function clik5(){
    let userUnderLine=document.getElementById("input5").value;
    let underLine=document.getElementById("underline")
    underLine.innerHTML=`<h3>Your changing Style here:</h3> <p>${userUnderLine}</p>`

}