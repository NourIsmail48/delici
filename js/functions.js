function updateIndicators(){
    let currentIndicator=indicators[currentSlideIndex],
        oldIndicator=scCarousel.querySelector("li.active");
    oldIndicator.classList.remove("active");
    currentIndicator.classList.add("active");
};

function updateSlides(){
    let currentSlide = slides[currentSlideIndex],
        oldslide = document.querySelector(".sc-carousel-item.active");
    oldslide.classList.remove("active");
    currentSlide.classList.add("active"); 
};

function changeSlidesIndex(){
    currentSlideIndex = 0;
    setInterval(function(){
        updateIndicators();
        updateSlides();
        (currentSlideIndex < 2)?currentSlideIndex++:currentSlideIndex = 0;
    }, 6000);
};

function openPopup(popupName){
    let popupEle = document.querySelector(`.popup[data-popup-name="${popupName}"]`);
    popupEle.classList.remove("d-none");
    popupEle.classList.add("active");
    setTimeout(function(){
        popupEle.classList.add("show");
    }, 100);
};

function closePopup(){
    let popupEle = document.querySelector(`.popup.active`);
    popupEle.classList.remove("show");
    setTimeout(function(){
        popupEle.classList.remove("active");
        popupEle.classList.add("d-none");
    }, 1000);
};

function resetForm(that) {
    let form = that.closest("form");
    form.querySelectorAll(".form-control.border-danger").forEach(function(input) {
        input.classList.remove("border-danger");
        input.nextElementSibling.classList.add("d-none");
    });
    form.reset();
    that.classList.add("d-none");
};

function checkInput(input){
    let inputName = input.name,
        inputValue = input.value,
        isEmpty = inputValue === "",
        errorEle = document.querySelector(`p.alert-msg[data-error-name="${inputName}"]`),
        isInvalid = !regexInputs[inputName]?.test(inputValue),
        errorMsg = "",
        reset = input.closest("form").querySelector("form .reset");
    if(isEmpty){
        errorMsg = "This field is required.";
    }else if(isInvalid){
        switch(inputName){
            case 'name':
                errorMsg = "Enter letters only.";
                break;
            case 'phone':
                errorMsg = "Enter a valid Egyptian phone number.";
                break;
            case 'seats':
                errorMsg = "Available seats from 1 to 15";
                break;
            case 'email':
                errorMsg = "Invalid email address.";
                break;
        };
    };
    if(isEmpty || isInvalid){
        input.classList.add("border-danger");
        errorEle.textContent = errorMsg;
        errorEle.classList.remove("d-none");
        input.dataset.valid = false;
        reset.classList.remove("d-none");
    }else{
        input.classList.remove("border-danger");
        errorEle.classList.add("d-none");
        input.dataset.valid = true;
        reset.classList.add("d-none");
    };
};

function checkDate(that){
    let now = new Date(),
        inputValue = that.value,
        selectedDate = new Date(inputValue),
        isEmpty = inputValue === "",
        errorMsg = "",
        isInvalid,
        errorEle = document.querySelector(`p.alert-msg[data-error-name="${that.name}"]`),
        reset = that.closest("form").querySelector("form .reset");
    if(now.getFullYear() === selectedDate.getFullYear() 
        && now.getMonth() === selectedDate.getMonth() 
        && now.getDate() === selectedDate.getDate() 
        && selectedDate.getTime() > now.getTime() 
        && selectedDate.getHours() >= 7 
        && selectedDate.getHours() < 21){
        isInvalid = false;
    }else if(isEmpty){
        errorMsg = "This field is required.";
    }else {
        isInvalid = true;
        errorMsg = "Future time today (7 AM : 9 PM).";
    };
    if(isEmpty || isInvalid){
        that.classList.add("border-danger");
        errorEle.textContent = errorMsg;
        errorEle.classList.remove("d-none");
        that.dataset.valid = false;
        reset.classList.remove("d-none");
    }else{
        that.classList.remove("border-danger");
        errorEle.classList.add("d-none");
        that.dataset.valid = true;
        reset.classList.add("d-none");
    };
};

function checkMsg(that){
    let value = that.value.trim(),
        isEmpty = value === "",
        errorMsg = "",
        isInvalid,
        errorEle = document.querySelector(`p.alert-msg[data-error-name="${that.name}"]`),
        reset = that.closest("form").querySelector("form .reset");
    if(value.length >= 10 && value.length <= 300){
        isInvalid = false;
    }else if(isEmpty){
        errorMsg = "This field is required.";
    }else{
        isInvalid = true;
        errorMsg = "Message: 10-300 characters.";
    };
    if(isEmpty || isInvalid){
        that.classList.add("border-danger");
        errorEle.textContent = errorMsg;
        errorEle.classList.remove("d-none");
        that.dataset.valid = false;
        reset.classList.remove("d-none");
    }else{
        that.classList.remove("border-danger");
        errorEle.classList.add("d-none");
        that.dataset.valid = true;
        reset.classList.add("d-none");
    };
};

function formButton(that){
    let form = that.closest("form");
    form.querySelectorAll(".form-control:not(:last-child)").forEach(function(input) {
        if(input.name == 'date'){
            checkDate(input);
        }else if(input.name == 'message'){
            checkMsg(input);
        }else{
            checkInput(input);
        };
    });
    if (form.querySelectorAll(".form-control.border-danger").length == 0){
        form.reset();
    };
};

function updateNavLink(sectionId){
    let section = document.querySelector(`#${sectionId}`),
        sectionTop = section.offsetTop,
        sectionHeight = section.clientHeight,
        sectionBottom = sectionTop + sectionHeight;
    if(window.scrollY>sectionTop-navEle.clientHeight && window.scrollY<sectionBottom-navEle.clientHeight){
        let sectionId = section.getAttribute('id'),
            navLinkOfSection = document.querySelector(`a[href="#${sectionId}"]`),
            liNavLinkeOfSection = navLinkOfSection.parentElement,
            currentNavLink = navEle.querySelector(".nav-item.active");
            popupNavLinkOfSection = document.querySelector(`.popup[data-popup-name='navbar'] a[href="#${sectionId}"]`),
            popupLiNavLinkeOfSection = popupNavLinkOfSection.parentElement,
            popupCurrentNavLink = popupNavbar.querySelector(".popup[data-popup-name='navbar'] li.active");
        currentNavLink.classList.remove("active");
        liNavLinkeOfSection.classList.add("active");
        popupCurrentNavLink.classList.remove("active");
        popupLiNavLinkeOfSection.classList.add("active");
    };
};

function checkScrolledNav(){
    if(window.scrollY > 20){
        navEle.classList.add("scrolled");
    }else{
        navEle.classList.remove("scrolled");
    };
};

function meals(category, i) {
    return `
        <div class="meal row mx-0 align-items-center" data-meal-category="${category[i].type}" style="transition-delay: ${(i * 0.3)}s;">
            <div class="col-4 col-lg-3 p-0 center">
                <div class="image">
                    <div class="meal-img" style="background-image: url(./images/${category[i].images[0]});"></div>
                    <div class="layout text-black">
                        <i class="fa-regular fa-square-plus" onclick="showPopupMeal(${category[i].id})"></i>
                    </div>
                </div>
            </div>
            <div class="col-8 col-lg-9">
                <div class="description">
                    <div class="d-flex flex-column flex-sm-row align-items-sm-center flex-md-row align-items-md-center column-gap-3 mb-2">
                        <h5 class="name m-0">${category[i].name}</h5>
                        <div class="line d-none d-sm-block"></div>
                        <h5 class="price m-0">${category[i].price}</h5>
                    </div>
                    <p class="mb-0">${category[i].miniDescription}</p>
                </div>
            </div>
        </div>`;
};

function showMeals(category) {
    let part1 = document.querySelector(".menu-meals .row .part1 .item"),
        part2 = document.querySelector(".menu-meals .row .part2 .item"),
        categoryLength = category.length,
        halfLength = Math.ceil(categoryLength/2);
    part1.innerHTML = "";
    part2.innerHTML = "";
    for (let i = 0; i < categoryLength; i++){
        if(i < halfLength){
            part1.innerHTML += `${meals(category, i)}`;
        }else{
            part2.innerHTML += `${meals(category, i)}`;
        };
    };
};

function getCategory(category) {
    switch (category) {
        case "BreakFast":
            return BreakFast;
        case "Lunch":
            return Lunch;
        case "Dinner":
            return Dinner;
        case "Drinks":
            return Drinks;
    }
};

function mealsState(state) {
    if(state == "empty"){
        menuMeals.classList.remove("active", "show");
        menuEmpty.classList.remove("d-none");
    }else if(state == "full"){
        menuMeals.classList.add("active", "show");
        menuEmpty.classList.add("d-none");
    }
};

function searchMeal(value) {
    let currentCategory = document.querySelector(".category.active"),
        categoryName = currentCategory.dataset.categoryName,
        categoryArr = getCategory(categoryName),
        filterMeals = categoryArr.filter(function(meal){
            return meal.name.toLowerCase().includes(value.trim().toLowerCase());
        });
    if(filterMeals.length){
        showMeals(filterMeals);
        mealsState("full");
    }else{
        mealsState("empty");
    }
};

function popupMeal(meal) {
    return `
        <i class="fa-regular fa-circle-xmark exit" onclick="closePopup()"></i>
        <div class="head text-center mb-4">
            <h6>SPECIAL SELECTION</h6>
            <img src="./images/separator.svg" alt="" class="img-fluid">
            <h2 class="display-6 text-light">${meal.name}</h2>
        </div>
        <div class="body">
            <div class="meal-carousel" data-meal-id="${meal.id}">
                <div class="meal-img rounded-3">
                    <img src="./images/${meal.images}" alt="" class="img-fluid">
                </div>
                <div class="meal-price px-2 py-1 px-sm-3 py-sm-2 rounded-start">
                    <h5 class="mb-0 fw-bold">$${meal.price}</h5>
                </div>
                <button class="prev" onclick="changeMeal(this)">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button class="next" onclick="changeMeal(this)">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>
            <div class="meal-description mt-3">
                <p class="mb-0">${meal.description}</p>
            </div>
        </div>`;
};

function showPopupMeal(mealId) {
    let mealPopup = document.querySelector('.popup[data-popup-name="meal"] .item'),
        meal = getMealById(mealId);
    mealPopup.innerHTML = popupMeal(meal);
    popupPrevBtn = document.querySelector('.popup[data-popup-name="meal"] .item .prev');
    popupNextBtn = document.querySelector('.popup[data-popup-name="meal"] .item .next');
    openPopup("meal");
};

function getMealById(mealId) {
    return allMenu.filter(function(meal){
        return meal.id == mealId;
    })[0];
};

function updateMealPopup(meal) {
    let popup = document.querySelector('.popup[data-popup-name="meal"] .item'),
        popupName = popup.querySelector(".head h2"),
        popupPrice = popup.querySelector(".meal-price"),
        popupImg = popup.querySelector(".meal-img img"),
        popupDes = popup.querySelector(".meal-description");
    popupName.textContent = meal.name;
    popupPrice.firstElementChild.textContent = `$${meal.price}`;
    popupDes.firstElementChild.textContent = meal.description;
    popupImg.setAttribute("src", `./images/${meal.images}`);
};

function changeMeal(button) {
    let mealCarousel = document.querySelector(".meal-carousel"), 
        mealId = mealCarousel.dataset.mealId, 
        currentMeal = getMealById(mealId), 
        category = currentMeal.type, 
        categoryArr = getCategory(category), 
        indexOfMeal = categoryArr.indexOf(currentMeal), 
        newIndex, 
        newMeal;
    if(button.classList.contains("next")){
        newIndex = ++indexOfMeal;
        if(newIndex > categoryArr.length - 1){
            newIndex = 0;
        }
    }else if(button.classList.contains("prev")){
        newIndex = --indexOfMeal;
        if(newIndex < 0){
            newIndex = categoryArr.length - 1;
        }
    }
    newMeal = categoryArr[newIndex];
    mealCarousel.dataset.mealId = newMeal.id;
    updateMealPopup(newMeal);
};

function updateCategoryActive(category, bool=false) {
    let currentCategory = document.querySelector(".category.active"),
        categoryArr = getCategory(category.dataset.categoryName);
    currentCategory.classList.remove("active");
    category.classList.add("active");
    if(currentCategory != category || bool){
        menuMeals.classList.remove("active", "show");
        showMeals(categoryArr);
        menuMeals.classList.add("active");
        setTimeout(function() {
            menuMeals.classList.add("show")
        }, 1);
        menuEmpty.classList.add("d-none");
        searchInput.value = "";
        cancelSearch.classList.add("d-none");
    }
};

function goToCategory(category) {
    let li = document.querySelector(`.menu-category .category[data-category-name="${category}"]`),
        topOfMenu = document.querySelector("#Menu").offsetTop,
        bool = true;
    function scroll() {
        if(window.scrollY >= topOfMenu - window.innerHeight){
            updateCategoryActive(li, bool);
            window.removeEventListener("scroll", scroll);
        }
    };
    window.addEventListener("scroll", scroll);
    window.scrollTo(0, topOfMenu + navEle.offsetHeight * 1.5);
};