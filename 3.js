setTimeout(function(){
    let str=""
    for(let i of matn){
        if(i.charCodeAt(0)>=48 && i.charCodeAt(0)<=57){
            str +="*"
        }else{
            str +=i
        }
    }
    console.log(str)

},1000)
let matn=prompt("Problemalarim xuddi 'влажни' salfetkaga oʻxshaydi bittasini tortsam ikkinchisi chiqib keladi (matn+son kirtng>)>")