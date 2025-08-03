const startbtn =document.querySelector('.start-stop')
const reset =document.querySelector('.reset')
const timer = document.querySelector('.timer')
let Status= "stopped"
let interval= null;
let second= 0;
let minute= 0;
let hour= 0;
let new1= 0;
let new2 = 0;
let new3=0;



function increment(){
 second++
if (second/60 === 1){
    minute++
    second=0
    if ( minute/60===1){
        hour++
        minute=0
    }
}
if (second<10){
    new1= "0"+second.toString();
}else{
    new1=second;
}
if (minute<10){
    new2= "0"+ minute.toString();
}else{
    new2=minute;
}
if (hour<10){
    new3= "0"+ hour.toString();
}else{
    new3=hour;
}
timer.innerText= new3+':'+ new2 +':'+new1

}
    
startbtn.addEventListener('click', function(){
    if (Status==="stopped"){
        interval=window.setInterval(increment, 1000)
        startbtn.innerHTML=`<i class="fa-solid fa-pause" id="pause"></i>`
        Status="played"
    }else{
        window.clearInterval(interval)
        startbtn.innerHTML=`<i class="fa-solid fa-play" id="play"></i>`
        Status="stopped"
    }
    
})

reset.addEventListener('click',function(){
    window.clearInterval(interval)
    second=0
    minute=0
    hour=0
    timer.innerText="00:00:00"
    startbtn.innerHTML=`<i class="fa-solid fa-play" id="play"></i>`
})
