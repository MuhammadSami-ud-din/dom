const container=document.getElementsByClassName('content-container')

for( let i=0 ; i < container.length ; i++){

    container[i].addEventListener('click', function(event) {
        container[i].classList.toggle('active')
        
       
    })
}

