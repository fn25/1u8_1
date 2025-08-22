let aniqla=function(matn){
    if(matn.length>=8){
        let katta=false
        let kichik=false
        let raqam=false
        for(let i of matn){
            if(i.charCodeAt(0)>64 && i.charCodeAt(0)<91){
                katta=true
                break
            }
        }
        for(let i of matn){
            if(i.charCodeAt(0)>96 && i.charCodeAt(0)<123){
                kichik=true
                break
            }

        }
        for(let i of matn){
            if(i.charCodeAt(0)>=48 && i.charCodeAt(0)<=57){
                raqam=true
                break
            }
        }
        if(kichik && katta && raqam){
            return "Kuchli parol"
        }else{
            let str="Kuchsiz parol: "
            if(katta===false){
                str +="Katta harf yuq, "
            }
            if(!kichik){
                str +="Kichik harf yuq,  "
            }
            if(raqam==false){
                str +="raqam yuq, "
            }
          
            return str
        }
            
        }
        
    
    return "Kuchsiz parol: 8 ta belgidan kam"
    }

let matn=prompt("Telefoniyz paroli> ")

console.log(aniqla(matn))
