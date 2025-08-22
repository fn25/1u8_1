function chiqar(cnt) {
  console.log(`Matnda ${cnt} ta siz kiortgan harf bor`);
  console.log("                              ")
  console.log("**********************")
  console.log("Imtihonlar bo’lmasa o’qish go’zal aslida")
  console.log("Ko’p ishlarni qoldirdim o’qishimni dastida")
console.log("Og’zaki imritihondan yozma imtihon qiyundur")
console.log("Telefoning qayda desalar derman parta ostida")
}

function aniqla(callback,matn,h) {
    let cnt=0;
    for(let i of matn){
    if(i.toLowerCase()==h.toLowerCase()){
            cnt++
    }
  }
  callback(cnt);
}
matn="Amakiakalarnikidaligimizda"
let a=prompt("'Amakiakalarnikidaligimizda' dan qidrgan harfyzni krtng> ")
aniqla(chiqar,matn,a)
