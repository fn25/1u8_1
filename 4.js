function output(ls) {


  console.log(ls[0][0]+"." +ls[1]);
}

function qisqar(callback,fish) {
  let ls=fish.split(" ").map(String)
  if(ls.length>=2){

      callback(ls);


  }else{
    console.log("Noto‘g‘ri format: Ism va familiya kiritilishi kerak")
  }
}
ls1="Alisher Boburov"
qisqar(output,ls1);
ls2="Jasur"
qisqar(output,ls2);
