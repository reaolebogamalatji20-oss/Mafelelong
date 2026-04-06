    let slideIndex = [1, 1, 1];
    let slideId = ["slideshow-1", "slideshow-2", "slideshow-3"];

    // Show initial slides
    showSlides(1, 0);
    showSlides(1, 1);
    showSlides(1, 2);

    function changeSlide(n, no) {
        showSlides(slideIndex[no] += n, no);}

    function showSlides(n, no) {
        let i;
        let container = document.getElementById(slideId[no]);
        let slides = container.getElementsByClassName("slide");
        if (n > slides.length) {slideIndex[no] = 1}    
        if (n < 1) {slideIndex[no] = slides.length}
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }
        slides[slideIndex[no]-1].style.display = "block";  
    }
