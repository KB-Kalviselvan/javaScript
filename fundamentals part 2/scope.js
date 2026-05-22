

const $name = 'kalvi, from T.V.M' // GLOBAL SCOPE

function logTrueName() {
    const name = 'spiderman, from Marvel' //FUNCTION SCOPE
   if(true) {
    const name = 'SUPER MAN, FROM DC'  //BLOCK SCOPE
console.log(name)
}
    console.log(name)
}

console.log($name)
logTrueName()


