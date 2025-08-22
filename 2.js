let hisobla=(narx,son) =>{
    if(isNaN(narx) || isNaN(son)){
        return "Son kirtng!"
    }
    let sum=narx*son;
    let dast=sum
    if(sum>100_000){
        sum=sum*0.9

    }
    return sum+" (Chegirma qullandi: "+dast+"x0.9)"

}
console.log(hisobla(30000,4))
console.log(hisobla(30000,"gd"))
