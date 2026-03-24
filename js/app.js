$(document).ready(function () {
  $('#searchSmallIcon').click(function () {
    $(".smallSearch").addClass('active');
  }); $('.closebtn').click(function () {
    $(".smallSearch").removeClass('active')
  });

  $('.bannerSlider').slick({
    autoplay: true,
    autoplaySpeed: 2000,
    prevArrow: '#prevArrow',
    nextArrow: '#nextArrow',
    dots: true,
    dotsClass: 'bannerDots',
  });

  $('.featureSlider').slick({
    autoplay: true,
    autoplaySpeed: 2000,
    dots: true,
    dotsClass: 'featureDots',
  });
});

var mixer = mixitup('.filter');

$('.countTime').countdown('2025/01/30', function(event) {
  $('#days').html(event.strftime('%D'));  
  $('#hours').html(event.strftime('%H'));   
  $('#mins').html(event.strftime('%M'));    
  $('#secs').html(event.strftime('%S'));    
});


