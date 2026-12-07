function verificar() {
    const data = new Date()
    const ano = data.getFullYear()
    const fAno = document.getElementById('txtano')
    const res = document.getElementById('res')
    if (fAno.value.length == 0 || Number(fAno.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente')
    } else {
        const fsex = document.getElementsByName('radsex')
        const idade = ano - Number(fAno.value)
        let gênero = ""
        const img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if (fsex[0].checked) {
            gênero = 'Homem'
            if(idade >= 0 && idade  < 10){
                // Criança
            }else if(idade >= 10 && idade < 21){
                // Jovem
            }else if(idade >= 21 && idade < 50){
                // Adulto
            }else{
                // Idoso
            }
        } else if (fsex[1].checked) {
            gênero = 'Mulher'
             if(idade >= 0 && idade  < 10){
                // Criança
            }else if(idade >= 10 && idade < 21){
                // Jovem
            }else if(idade >= 21 && idade < 50){
                // Adulto
            }else{
                // Idoso
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos`
    }
}