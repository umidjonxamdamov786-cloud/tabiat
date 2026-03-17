
let score = 0;

// Ovozli AI funksiyasi
function speak(text){
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "uz-UZ";
    speechSynthesis.speak(speech);
}

// Ovoz bilan gapirish
document.getElementById("speakBtn").onclick = function(){
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "uz-UZ";
    recognition.start();

    recognition.onresult = function(event){
        let text = event.results[0][0].transcript.toLowerCase();
        let javob = "";

        if(text.includes("plastik") || text.includes("paket")){
            javob = "Plastik tabiatga 400 yil zarar yetkazadi!";
        }
        else if(text.includes("piyoda") || text.includes("velosiped")){
            javob = "Ajoyib! Siz havoni toza saqlashga hissa qo'shdingiz.";
        }
        else if(text.includes("daraxt")){
            javob = "Daraxt ekish tabiatni himoya qilishning eng yaxshi usuli.";
        }
        else{
            javob = "Iltimos ekologiyaga foydali ish haqida gapiring.";
        }

        document.getElementById("result").innerText = javob;
        speak(javob);
    }
}

// Kamera bilan rasm olish
document.getElementById("cameraBtn").onclick = async function(){
    // Foydalanuvchi kamerani ochadi
    const video = document.createElement("video");
    video.autoplay = true;
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;

    // Rasm olish
    const canvas = document.createElement("canvas");
    canvas.width = 224;
    canvas.height = 224;
    const ctx = canvas.getContext("2d");

    setTimeout(async ()=>{
        ctx.drawImage(video,0,0,224,224);
        stream.getTracks().forEach(track => track.stop());

        // TensorFlow Lite bilan aniqlash (misol)
        // real model ishlashi uchun tflite load qilish kerak
        let detected = "Plastik"; // misol uchun
        document.getElementById("result").innerText = "Aniqlandi: "+detected;

        // Mini o'yin ball
        if(detected=="Plastik") score+=10;
        document.getElementById("score").innerText = "Ball: "+score;
    },2000);
}
// TFLite JS: https://www.tensorflow.org/lite/guide/javascript