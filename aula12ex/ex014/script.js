function carregar(){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`
    if(hora >= 0 && hora < 12){
        // Dia
        img.src = 'manhã.png'
        document.body.style.background = '#f1da92'
    }else if(hora >= 12 && hora < 18 ){
        // tardte
        img.src = 'tarde.png'
        document.body.style.background = '#d38e37'
    }else{
        // noite
        img.src = 'noite.png'
        document.body.style.background = '#33373e'
    }
}