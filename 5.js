const aylan=(vaqt) =>{
    if(vaqt<0 || isNaN(vaqt)){
        console.log("Noto‘g‘ri ma‘lumot: Daqiqa manfiy bo‘lmasligi kerak")
        return;
    }
    let s=vaqt%60
    let v=Math.floor(vaqt/60)
    console.log(v+" soat "+s+" daqiqa")
}
aylan(135)
aylan(-10)
aylan("340")
aylan("gfvds")
