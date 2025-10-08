var screen = document.getElementById('src')

function equal(){
    try{
        screen.value = eval(screen.value)
    }
    catch{
        screen.value = 'Error!'
    }
}

function factorial(){
    var i, num, f
    f=1
    num = screen.value
    for(i=1; i<=num; i++){
        f = f*i
    }
    screen.value = f
}

function negate(){
    var num, neg
    num = screen.value
    neg = -parseFloat(num)
    screen.value= neg
}

function square() {
    var num, sq
    num = screen.value
    sq = parseFloat(num) * parseFloat(num)
    screen.value = sq
}