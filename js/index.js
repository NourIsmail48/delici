let scCarousel = document.querySelector("#SC-Carousel"),
    nextCarousel = scCarousel.querySelector(".next"),
    prevCarousel = scCarousel.querySelector(".prev"),
    indicators = scCarousel.querySelectorAll("li"),
    slides = scCarousel.querySelectorAll(".sc-carousel-item"),
    currentSlideIndex
    popupBoxes = document.querySelectorAll(".popup .item"),
    regexInputs = {
        name : /^([A-Za-z]+|[A-Za-z]+\s[A-Za-z]+)$/,
        phone : /^(02)?01(0|1|2|5)[0-9]{8}$/,
        seats : /^([1-9]|1[0-5])$/,
        email : /^[A-Za-z_][A-Za-z_0-9\.]+@(gmail|yahoo)\.(com|org)$/
    },
    FormButton = document.querySelectorAll("form button"),
    navEle = document.querySelector("nav.navbar"),
    navLinks = navEle.querySelectorAll(".nav-item"),
    popupNavbar = document.querySelector(".popup[data-popup-name='navbar']")
    popupNavLinks = popupNavbar.querySelectorAll(".popup[data-popup-name='navbar'] li"),
    sections = document.querySelectorAll("section, header"),
    lastScroll = 0,
    menuContent = document.querySelector(".menu-content"),
    menuMeals = document.querySelector(".menu-meals"),
    categories = document.querySelectorAll("#Menu .category"),
    searchInput = document.querySelector(".menu-search input"),
    cancelSearch = document.querySelector(".menu-search i.cancel"),
    menuEmpty = document.querySelector(".menu-empty"),
    cancelSearchIcon = document.querySelector(".menu-search i.cancel"),
    progressBar = document.querySelector(".progress-bar");
changeSlidesIndex();
showMeals(getCategory('BreakFast'));
navLinks.forEach(function(navLink){
    navLink.addEventListener("click", function(e){
        e.preventDefault();
        let currentNavLink = navEle.querySelector(".nav-item.active"),
            currentId = navLink.lastElementChild.getAttribute("href");
            currentSection = document.querySelector(currentId),
            topOfSection = currentSection.offsetTop;
        currentNavLink.classList.remove("active");
        navLink.classList.add("active");
        window.scrollTo({
            top: topOfSection,
            left: 0,
        });
    });
});

window.addEventListener("scroll", function(){ 
    checkScrolledNav();
    let currentScroll = window.scrollY,
        scroll = document.documentElement.scrollHeight - window.innerHeight,
        scrolly = window.scrollY / scroll * 100;
    if (currentScroll > lastScroll && currentScroll > 100) {
        navEle.classList.add("top");
    } else {
        navEle.classList.remove("top");
    }
    lastScroll = currentScroll;
    sections.forEach(function(section){
        updateNavLink(section.id);
    });
    progressBar.style.width = `${scrolly}%`;
});

nextCarousel.addEventListener("click",function(){
    let currentSlide = scCarousel.querySelector(".sc-carousel-item.active"),
        newSlide = currentSlide.nextElementSibling ?? scCarousel.querySelector(".sc-carousel-item:nth-of-type(1)"),
        currentLi = scCarousel.querySelector("ul li.active"),
        nextLi = currentLi.nextElementSibling ?? scCarousel.querySelector("ul li:nth-of-type(1)");
    currentSlide.classList.remove("active");
    newSlide.classList.add("active");
    currentLi.classList.remove("active");
    nextLi.classList.add("active");
});

prevCarousel.addEventListener("click",function(){
    let currentSlide = scCarousel.querySelector(".sc-carousel-item.active"),
        newSlide = currentSlide.previousElementSibling ?? scCarousel.querySelector(".sc-carousel-item:nth-of-type(3)"),
        currentLi = scCarousel.querySelector("ul li.active"),
        prevLi = currentLi.previousElementSibling ?? scCarousel.querySelector("ul li:nth-of-type(3)");
    currentSlide.classList.remove("active");
    newSlide.classList.add("active");
    currentLi.classList.remove("active");
    prevLi.classList.add("active");
});

indicators.forEach(function(indicator, currentIndicator){
    indicator.addEventListener("click", function(){
        currentSlideIndex = currentIndicator;
        updateIndicators();
        updateSlides();
    });
});

popupBoxes.forEach(function(box){
    box.addEventListener('click', function(e){
        e.stopPropagation();
    });
});

FormButton.forEach(function(button){
    button.addEventListener('click', function(e){
        e.preventDefault();
        formButton(button);
    });
})

categories.forEach(function(category){
    category.addEventListener("click", function(){
        let currentCategory = document.querySelector(".category.active");
        menuMeals.classList.remove("active", "show");
        currentCategory.classList.remove("active");
        category.classList.add("active");
        categoryName = category.dataset.categoryName;
        showMeals(getCategory(categoryName));
        menuMeals.classList.add("active");
        setTimeout(function(){
            menuMeals.classList.add("show");
        });
    });
});

searchInput.addEventListener("keyup", function() {
    if(this.value){
        cancelSearchIcon.classList.remove("d-none");
    }else{
        cancelSearchIcon.classList.add("d-none");
    }
    searchMeal(this.value);
});

cancelSearch.addEventListener("click", function() {
    this.classList.add("d-none");
    searchInput.value = "";
    searchMeal(searchInput.value);
});