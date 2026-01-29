$(document).ready(function () {
    $('.menu-btn').on('click', function (e) {
        // 用 on 監聽 .burgar_btn 的點擊功能
        e.preventDefault();
        // 點擊 burgar_btn 時，讓原本的 a 連結效果無效
        $('.header-bar').toggleClass('open-menu');
        // 讓瀏覽器知道有點擊 .burgar_btn 的時候，會有收合功能，並在 body 產生一個新的 Class 名稱 burgar_btn-show
    });

    $('#BackTop').click(function(){ 
		$('html,body').animate({scrollTop:0}, 333);
	});
	$(window).scroll(function() {
		if ( $(this).scrollTop() > 300 ){
			$('#BackTop').fadeIn(222);
		} else {
			$('#BackTop').stop().fadeOut(222);
		}
	}).scroll();
});