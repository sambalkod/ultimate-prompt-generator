
let uploadedFile=null;
let isPro=false;

document.getElementById("mediaInput").addEventListener("change",function(e){
uploadedFile=e.target.files[0];
});

function generateAll(){

if(!uploadedFile){alert("Upload media dulu!");return;}

const theme=document.getElementById("themeSelect").value;
const product=document.getElementById("productName").value||"produk ini";

if((theme==="premium"||theme==="story") && !isPro){
alert("Template ini khusus PRO!");
return;
}

let prompt="",script="",caption="";

if(theme==="cinematic"){
prompt=`Cinematic video of ${product}, dramatic lighting, ultra HD.`;
script=`Rasakan pengalaman baru bersama ${product}.`;
caption=`#cinematic #premium`;
}

if(theme==="tiktok"){
prompt=`Vertical 9:16 TikTok affiliate style focusing on ${product}.`;
script=`Ini recommended banget! ${product} lagi viral!`;
caption=`#tiktokshop #racun`;
}

if(theme==="veo"){
prompt=`Ultra realistic ${product}, cinematic motion, 4K HDR.`;
script=`Teknologi masa depan hadir dalam ${product}.`;
caption=`#innovation #future`;
}

if(theme==="ads"){
prompt=`High converting commercial for ${product}.`;
script=`Saatnya upgrade ke ${product}.`;
caption=`#promo #diskon`;
}

if(theme==="premium"){
prompt=`High conversion master framework for ${product}.`;
script=`Stop scroll! ${product} sudah dipakai ribuan orang!`;
caption=`#highconversion`;
}

if(theme==="story"){
prompt=`Emotional storytelling cinematic ad for ${product}.`;
script=`Dulu saya ragu, sampai mencoba ${product}.`;
caption=`#storytelling`;
}

document.getElementById("promptOutput").value=prompt;
document.getElementById("scriptOutput").value=script;
document.getElementById("captionOutput").value=caption;
}

function copyAll(){
let text=document.getElementById("promptOutput").value+"\n\n"+
document.getElementById("scriptOutput").value+"\n\n"+
document.getElementById("captionOutput").value;
navigator.clipboard.writeText(text);
alert("Semua berhasil di-copy!");
}

function downloadAll(){
let text=document.getElementById("promptOutput").value+"\n\n"+
document.getElementById("scriptOutput").value+"\n\n"+
document.getElementById("captionOutput").value;
let blob=new Blob([text],{type:"text/plain"});
let link=document.createElement("a");
link.href=URL.createObjectURL(blob);
link.download="ultimate_prompt_bundle.txt";
link.click();
}

function unlockPro(){
let pass=prompt("Masukkan Password PRO:");
if(pass==="PRO123"){
isPro=true;
alert("PRO Mode Aktif!");
}else{
alert("Password salah!");
}
}
