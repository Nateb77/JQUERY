$(function(){
    
    var $para = $('p')
    var $mainTitle = $('#mainTitle')
    var $info = $('.info')
    var $button1 = $('#hideBtn')
    var $button2 = $('#showBtn')
    
    $button1.on('click',function(){$para.hide()})
    $button2.on('click',function(){$para.show()})

    });