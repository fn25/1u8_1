function changer(pul){
    if(isNaN(pul) || pul<0){
        console.log("Noto‘g‘ri ma‘lumot")
        return;
    }
    let som=pul/12500;
    console.log(som.toFixed(2))

}
changer(50000)
changer(125000)
changer(4234323)
changer("abc")
