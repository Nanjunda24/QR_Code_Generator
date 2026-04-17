
let inputText=document.getElementById("input");
let Qrgenerate=document.getElementById("generateQR");
let imageQR=document.getElementById("QRimg");
let Note=document.getElementById("note");


function generateQr(){
    if(inputText.value===""){
        alert("Please provide a valid text or URL");
        return //extra knowledge aftyer return statement no code will be executed
    }
        
    imageQR.setAttribute("src" ,"https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +inputText.value)
    
    Note.style.display='block';
    imageQR.style.display='block';
}

Qrgenerate.addEventListener('click' ,generateQr)