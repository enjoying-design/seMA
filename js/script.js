/* ===================================
   GSAP
=================================== */

gsap.registerPlugin(ScrollTrigger);


/* ===================================
   SMOOTH SCROLL
   LENIS
=================================== */

const semaLenis = new Lenis({
    duration: 1.35,
    smoothWheel: true,
    wheelMultiplier: 0.85,
    touchMultiplier: 1,
    anchors: true
});


if (
    document.body.classList.contains(
        "is-loading"
    )
) {
    semaLenis.stop();
}


semaLenis.on(
    "scroll",
    ScrollTrigger.update
);


gsap.ticker.add(function(time) {

    semaLenis.raf(
        time * 1000
    );

});


gsap.ticker.lagSmoothing(0);

/* ===================================
   MOBILE MENU
=================================== */

const mobileHamburger =
    document.querySelector(
        ".hamburger"
    );


const mobileGnb =
    document.querySelector(
        ".gnb"
    );


const mobileHeader =
    document.querySelector(
        "#header"
    );


const mobileMainMenus =
    document.querySelectorAll(
        ".gnb > ul > li"
    );


if (
    mobileHamburger &&
    mobileGnb &&
    mobileHeader
) {

    /* ===================================
       HAMBURGER CLICK
    =================================== */

    mobileHamburger.addEventListener(
        "click",

        function() {

            const isOpen =
                mobileGnb
                    .classList
                    .contains(
                        "active"
                    );


            mobileHamburger
                .classList
                .toggle(
                    "active"
                );


            mobileGnb
                .classList
                .toggle(
                    "active"
                );


            mobileHeader
                .classList
                .toggle(
                    "menu-open"
                );


            /* MENU OPEN */

            if (!isOpen) {

                document.body.style.overflow =
                    "hidden";


                if (
                    typeof semaLenis !==
                    "undefined"
                ) {

                    semaLenis.stop();

                }

            }


            /* MENU CLOSE */

            else {

                document.body.style.overflow =
                    "";


                if (
                    typeof semaLenis !==
                    "undefined" &&
                    !document.body
                        .classList
                        .contains(
                            "is-loading"
                        )
                ) {

                    semaLenis.start();

                }

            }

        }
    );


    /* ===================================
       SUB MENU ACCORDION
    =================================== */

    mobileMainMenus.forEach(
        function(menu) {

            const mainLink =
                menu.querySelector(
                    ":scope > a"
                );


            const subMenu =
                menu.querySelector(
                    ".sub"
                );


            if (
                !mainLink ||
                !subMenu
            ) {

                return;

            }


            mainLink.addEventListener(
                "click",

                function(event) {

                    if (
                        window.innerWidth > 600
                    ) {

                        return;

                    }


                    event.preventDefault();


                    const isActive =
                        menu
                            .classList
                            .contains(
                                "active"
                            );


                    mobileMainMenus.forEach(
                        function(item) {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    if (!isActive) {

                        menu.classList.add(
                            "active"
                        );

                    }

                }
            );

        }
    );

}

/* ===================================
   BANNER SLIDE
=================================== */

const bannerSlides =
    document.querySelectorAll(
        ".banner_slide"
    );

const bannerThumbs =
    document.querySelectorAll(
        ".banner_thumb"
    );

const bannerNum =
    document.querySelector(
        ".banner_num"
    );

const bannerBar =
    document.querySelector(
        ".banner_bar i"
    );

const bannerNext =
    document.querySelector(
        ".banner_arrow.next"
    );

const bannerPrev =
    document.querySelector(
        ".banner_arrow.prev"
    );


let bannerIndex = 0;

let bannerTimer;

const bannerDelay = 5000;


/* BANNER BAR */

function runBannerBar() {

    if (!bannerBar) {
        return;
    }


    gsap.killTweensOf(
        bannerBar
    );


    gsap.set(
        bannerBar,
        {
            width: "0%"
        }
    );


    gsap.to(
        bannerBar,
        {
            width: "100%",

            duration:
                bannerDelay / 1000,

            ease: "none"
        }
    );

}


/* BANNER CHANGE */

function changeBanner(index) {

    if (
        !bannerSlides.length ||
        !bannerSlides[index]
    ) {
        return;
    }


    bannerSlides.forEach(
        function(slide) {

            slide.classList.remove(
                "active"
            );

        }
    );


    bannerThumbs.forEach(
        function(thumb) {

            thumb.classList.remove(
                "active"
            );

        }
    );


    bannerSlides[index]
        .classList.add(
            "active"
        );


    if (
        bannerThumbs[index]
    ) {

        bannerThumbs[index]
            .classList.add(
                "active"
            );

    }


    gsap.fromTo(
        bannerSlides[index],

        {
            opacity: 0,

            scale: 1.04
        },

        {
            opacity: 1,

            scale: 1,

            duration: 1,

            ease: "power3.out"
        }
    );


    const activeBannerText =
        bannerSlides[index]
            .querySelector(
                ".banner_text"
            );


    if (
        activeBannerText
    ) {

        gsap.fromTo(
            activeBannerText,

            {
                y: 60,

                opacity: 0
            },

            {
                y: 0,

                opacity: 1,

                duration: 0.8,

                delay: 0.2,

                ease: "power3.out"
            }
        );

    }


    bannerIndex = index;


    if (
        bannerNum
    ) {

        bannerNum.textContent =
            `${bannerIndex + 1} / ${bannerSlides.length}`;

    }


    restartBanner();

}


/* NEXT */

function nextBanner() {

    let nextIndex =
        bannerIndex + 1;


    if (
        nextIndex >=
        bannerSlides.length
    ) {

        nextIndex = 0;

    }


    changeBanner(
        nextIndex
    );

}


/* PREV */

function prevBanner() {

    let prevIndex =
        bannerIndex - 1;


    if (
        prevIndex < 0
    ) {

        prevIndex =
            bannerSlides.length - 1;

    }


    changeBanner(
        prevIndex
    );

}


/* BANNER AUTO */

function restartBanner() {

    clearInterval(
        bannerTimer
    );


    runBannerBar();


    bannerTimer =
        setInterval(
            function() {

                nextBanner();

            },

            bannerDelay
        );

}


/* BANNER EVENT */

if (
    bannerNext
) {

    bannerNext.addEventListener(
        "click",

        function() {

            nextBanner();

        }
    );

}


if (
    bannerPrev
) {

    bannerPrev.addEventListener(
        "click",

        function() {

            prevBanner();

        }
    );

}


bannerThumbs.forEach(
    function(thumb) {

        thumb.addEventListener(
            "click",

            function() {

                const index =
                    Number(
                        this.dataset.index
                    );


                changeBanner(
                    index
                );

            }
        );

    }
);


if (
    bannerSlides.length
) {

    changeBanner(0);

}

/* ===================================
   TODAY DATE
=================================== */

const todayDate =
    document.querySelector(
        "#today_date"
    );


function updateTodayDate() {

    if (!todayDate) {
        return;
    }


    const now =
        new Date();


    const dateParts =
        new Intl.DateTimeFormat(
            "en-US",
            {
                timeZone: "Asia/Seoul",

                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }
        ).formatToParts(now);


    const dateValue = {};


    dateParts.forEach(
        function(part) {

            dateValue[part.type] =
                part.value;

        }
    );


    const weekday =
        new Intl.DateTimeFormat(
            "en-US",
            {
                timeZone: "Asia/Seoul",

                weekday: "short"
            }
        ).format(now);


    todayDate.textContent =
        `Today ${dateValue.year}. ${dateValue.month}. ${dateValue. day}(${weekday})`;

}


/* 처음 실행 */

updateTodayDate();


/* 날짜 자동 갱신 */

setInterval(
    updateTodayDate,
    60000
);

/* ===================================
   PROGRAM AUTO CAROUSEL
=================================== */

const programCards =
    document.querySelectorAll(
        ".program_item"
    );


const programInfo =
    document.querySelector(
        ".program_info"
    );


const programNext =
    document.querySelector(
        ".program .program_arrow.next"
    );


const programPrev =
    document.querySelector(
        ".program .program_arrow.prev"
    );


let programIndex = 1;

let programTimer;

const programDelay = 3500;


/* PROGRAM UPDATE */

function updateProgram() {

    const total =
        programCards.length;


    if (!total) {
        return;
    }


    programCards.forEach(
        function(card) {

            card.classList.remove(
                "pos-far-left",
                "pos-left",
                "pos-center",
                "pos-right",
                "pos-far-right",
                "active"
            );

        }
    );


    const farLeftIndex =
        (
            programIndex -
            2 +
            total
        ) % total;


    const leftIndex =
        (
            programIndex -
            1 +
            total
        ) % total;


    const centerIndex =
        programIndex;


    const rightIndex =
        (
            programIndex +
            1
        ) % total;


    const farRightIndex =
        (
            programIndex +
            2
        ) % total;


    programCards[farLeftIndex]
        .classList.add(
            "pos-far-left"
        );


    programCards[leftIndex]
        .classList.add(
            "pos-left"
        );


    programCards[centerIndex]
        .classList.add(
            "pos-center",
            "active"
        );


    programCards[rightIndex]
        .classList.add(
            "pos-right"
        );


    programCards[farRightIndex]
        .classList.add(
            "pos-far-right"
        );


    const place =
        programCards[
            centerIndex
        ].dataset.place;


    const date =
        programCards[
            centerIndex
        ].dataset.date;


    if (
        programInfo
    ) {

        programInfo.innerHTML = `
            <strong>${place}</strong>
            <span>${date}</span>
        `;

    }

}


/* PROGRAM NEXT */

function nextProgram() {

    programIndex++;


    if (
        programIndex >=
        programCards.length
    ) {

        programIndex = 0;

    }


    updateProgram();

    restartProgram();

}


/* PROGRAM PREV */

function prevProgram() {

    programIndex--;


    if (
        programIndex < 0
    ) {

        programIndex =
            programCards.length - 1;

    }


    updateProgram();

    restartProgram();

}


/* PROGRAM AUTO */

function restartProgram() {

    clearInterval(
        programTimer
    );


    programTimer =
        setInterval(
            function() {

                nextProgram();

            },

            programDelay
        );

}


/* PROGRAM EVENT */

if (
    programNext
) {

    programNext.addEventListener(
        "click",

        function() {

            nextProgram();

        }
    );

}


if (
    programPrev
) {

    programPrev.addEventListener(
        "click",

        function() {

            prevProgram();

        }
    );

}


if (
    programCards.length
) {

    updateProgram();

    restartProgram();

}

/* ===================================
   COLLECTION
=================================== */

const collectionSection =
    document.querySelector(".collection");

const collectionInner =
    document.querySelector(".collection_inner");

const collectionRight =
    document.querySelector(".collection_right");

const collectionGallery =
    document.querySelector(".collection_gallery");


let collectionMobileSlider = null;
let collectionMobileTween = null;
let collectionResizeTimer = null;


/* ===================================
   COLLECTION PC
   1101px 이상
=================================== */

if (
    collectionSection &&
    collectionInner &&
    collectionRight &&
    collectionGallery
) {

    const collectionMatchMedia =
        gsap.matchMedia();


    collectionMatchMedia.add(
        "(min-width: 1101px)",

        function() {

            const collectionPinTween =
                gsap.to(
                    collectionGallery,
                    {
                        y: function() {

                            return -(
                                collectionGallery.scrollHeight -
                                collectionRight.clientHeight
                            );

                        },

                        ease: "none",

                        scrollTrigger: {

                            trigger:
                                collectionSection,

                            start:
                                "top top",

                            end:
                                function() {

                                    return "+=" +
                                        (
                                            collectionGallery.scrollHeight -
                                            collectionRight.clientHeight
                                        );

                                },

                            scrub: true,

                            pin:
                                collectionInner,

                            pinSpacing:
                                true,

                            anticipatePin:
                                1,

                            invalidateOnRefresh:
                                true

                        }

                    }
                );


            return function() {

                collectionPinTween.kill();


                gsap.set(
                    collectionGallery,
                    {
                        clearProps:
                            "transform"
                    }
                );

            };

        }
    );

}


/* ===================================
   TABLET + MOBILE SLIDER
   1100px 이하
=================================== */

function createCollectionMobileSlider() {

    if (
        !collectionRight ||
        !collectionGallery
    ) {
        return;
    }


    /* PC에서는 슬라이더 제거 */

    if (
        window.innerWidth > 1100
    ) {

        destroyCollectionMobileSlider();

        return;

    }


    /* 중복 생성 방지 */

    if (
        collectionMobileSlider
    ) {
        return;
    }


    const collectionImages =
        collectionGallery
            .querySelectorAll(
                ".collect_img img"
            );


    if (
        !collectionImages.length
    ) {
        return;
    }


    /* SLIDER */

    collectionMobileSlider =
        document.createElement(
            "div"
        );


    collectionMobileSlider.className =
        "collection_mobile_slider";


    /* TRACK */

    const collectionTrack =
        document.createElement(
            "div"
        );


    collectionTrack.className =
        "collection_mobile_track";


    /* GROUP 01 */

    const collectionGroup01 =
        document.createElement(
            "div"
        );


    collectionGroup01.className =
        "collection_mobile_group";


    collectionImages.forEach(
        function(image) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "collection_mobile_item";


            const cloneImage =
                image.cloneNode(true);


            item.appendChild(
                cloneImage
            );


            collectionGroup01
                .appendChild(
                    item
                );

        }
    );


    /* GROUP 02 */

    const collectionGroup02 =
        collectionGroup01
            .cloneNode(true);


    collectionTrack.appendChild(
        collectionGroup01
    );


    collectionTrack.appendChild(
        collectionGroup02
    );


    collectionMobileSlider
        .appendChild(
            collectionTrack
        );


    collectionRight.appendChild(
        collectionMobileSlider
    );


    gsap.set(
        collectionTrack,
        {
            xPercent: 0
        }
    );


    collectionMobileTween =
        gsap.to(
            collectionTrack,
            {
                xPercent: -50,

                duration: 55,

                ease: "none",

                repeat: -1
            }
        );

}


/* ===================================
   SLIDER DESTROY
=================================== */

function destroyCollectionMobileSlider() {

    if (
        collectionMobileTween
    ) {

        collectionMobileTween.kill();

        collectionMobileTween = null;

    }


    if (
        collectionMobileSlider
    ) {

        collectionMobileSlider.remove();

        collectionMobileSlider = null;

    }

}


/* 처음 실행 */

createCollectionMobileSlider();


/* ===================================
   COLLECTION RESIZE
=================================== */

window.addEventListener(
    "resize",

    function() {

        clearTimeout(
            collectionResizeTimer
        );


        collectionResizeTimer =
            setTimeout(
                function() {

                    if (
                        window.innerWidth <= 1100
                    ) {

                        createCollectionMobileSlider();

                    } else {

                        destroyCollectionMobileSlider();

                    }


                    semaLenis.resize();

                    ScrollTrigger.refresh();


                    if (
                        typeof AOS !==
                        "undefined"
                    ) {

                        AOS.refreshHard();

                    }

                },

                200
            );

    }
);


/* ===================================
   RESEARCH MOBILE ACCORDION
=================================== */

const researchFolders =
    document.querySelectorAll(
        ".research_folder"
    );


const researchFolderHits =
    document.querySelectorAll(
        ".folder_hit"
    );


function setResearchMobileAccordion() {

    if (
        window.innerWidth <= 600
    ) {

        const activeFolder =
            document.querySelector(
                ".research_folder.active"
            );


        if (
            !activeFolder &&
            researchFolders.length
        ) {

            researchFolders[0]
                .classList.add(
                    "active"
                );

        }

    } else {

        researchFolders.forEach(
            function(folder) {

                folder.classList.remove(
                    "active"
                );

            }
        );

    }

}


setResearchMobileAccordion();


researchFolderHits.forEach(
    function(hit) {

        hit.addEventListener(
            "click",

            function() {

                if (
                    window.innerWidth > 600
                ) {

                    return;

                }


                const currentFolder =
                    this.closest(
                        ".research_folder"
                    );


                const isActive =
                    currentFolder
                        .classList
                        .contains(
                            "active"
                        );


                researchFolders.forEach(
                    function(folder) {

                        folder.classList.remove(
                            "active"
                        );

                    }
                );


                if (
                    !isActive
                ) {

                    currentFolder
                        .classList
                        .add(
                            "active"
                        );

                }


                setTimeout(
                    function() {

                        ScrollTrigger.refresh();

                        semaLenis.resize();

                    },

                    800
                );

            }
        );

    }
);


let researchResizeTimer;


window.addEventListener(
    "resize",

    function() {

        clearTimeout(
            researchResizeTimer
        );


        researchResizeTimer =
            setTimeout(
                function() {

                    setResearchMobileAccordion();

                },

                150
            );

    }
);



/* ===================================
   VISIT
=================================== */

const visitSection =
    document.querySelector(
        ".visit"
    );


const visitPlaces =
    document.querySelectorAll(
        ".visit_place"
    );


const visitDetailText =
    document.querySelector(
        ".visit_detail_text"
    );


const visitTitle =
    document.querySelector(
        ".visit_detail_text h3"
    );


const visitAddress =
    document.querySelector(
        ".visit_address"
    );


const visitTime =
    document.querySelector(
        ".visit_time"
    );


const visitMore =
    document.querySelector(
        ".visit_more"
    );


const visitImage =
    document.querySelector(
        ".visit_detail_img img"
    );


if (
    visitSection &&
    visitPlaces.length &&
    visitDetailText &&
    visitTitle &&
    visitAddress &&
    visitTime &&
    visitMore &&
    visitImage
) {

    let visitCurrentIndex = "";

    let visitTimeline = null;

    let visitRequestId = 0;


    function changeVisitPage(place) {

        const index =
            place.dataset.index;


        const title =
            place.dataset.title;


        const address =
            place.dataset.address;


        const time =
            place.dataset.time;


        const image =
            place.dataset.image;


        if (
            visitCurrentIndex === index
        ) {

            return;

        }


        visitCurrentIndex =
            index;


        visitRequestId++;


        const currentRequestId =
            visitRequestId;


        visitPlaces.forEach(
            function(item) {

                item.classList.remove(
                    "active"
                );

            }
        );


        place.classList.add(
            "active"
        );


        visitSection.classList.add(
            "active"
        );


        if (
            visitTimeline
        ) {

            visitTimeline.kill();

        }


        gsap.killTweensOf(
            [
                visitDetailText,
                visitMore,
                visitImage
            ]
        );


        const preloadImage =
            new Image();


        let imageReady = false;


        function startVisitTransition() {

            if (
                imageReady
            ) {

                return;

            }


            imageReady = true;


            if (
                currentRequestId !==
                visitRequestId
            ) {

                return;

            }


            visitTimeline =
                gsap.timeline();


            visitTimeline.to(
                visitDetailText,

                {
                    y: -10,

                    opacity: 0,

                    duration: 0.18,

                    ease: "power2.in"

                },

                0
            );


            visitTimeline.to(
                visitMore,

                {
                    y: -8,

                    opacity: 0,

                    duration: 0.18,

                    ease: "power2.in"

                },

                0
            );


            visitTimeline.to(
                visitImage,

                {
                    scale: 0.98,

                    opacity: 0,

                    duration: 0.22,

                    ease: "power2.in"

                },

                0
            );


            visitTimeline.add(
                function() {

                    visitTitle.textContent =
                        title;


                    visitAddress.textContent =
                        address;


                    visitTime.textContent =
                        time;


                    visitImage.src =
                        image;


                    visitImage.alt =
                        title;

                }
            );


            visitTimeline.fromTo(
                visitDetailText,

                {
                    y: 24,

                    opacity: 0
                },

                {
                    y: 0,

                    opacity: 1,

                    duration: 0.5,

                    ease: "power3.out"
                }
            );


            visitTimeline.fromTo(
                visitMore,

                {
                    y: 18,

                    opacity: 0
                },

                {
                    y: 0,

                    opacity: 1,

                    duration: 0.45,

                    ease: "power3.out"
                },

                "-=0.36"
            );


            visitTimeline.fromTo(
                visitImage,

                {
                    scale: 1.06,

                    opacity: 0
                },

                {
                    scale: 1,

                    opacity: 1,

                    duration: 0.8,

                    ease: "power3.out",


                    onComplete:
                        function() {

                            gsap.set(
                                visitImage,

                                {
                                    clearProps:
                                        "transform,opacity"
                                }
                            );

                        }

                },

                "-=0.5"
            );

        }


        preloadImage.onload =
            startVisitTransition;


        preloadImage.onerror =
            startVisitTransition;


        preloadImage.src =
            image;


        if (
            preloadImage.complete
        ) {

            startVisitTransition();

        }

    }


    const visitHoverMedia =
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );


    visitPlaces.forEach(
        function(place) {

            if (
                visitHoverMedia.matches
            ) {

                place.addEventListener(
                    "mouseenter",

                    function() {

                        changeVisitPage(
                            this
                        );

                    }
                );

            }


            place.addEventListener(
                "click",

                function() {

                    changeVisitPage(
                        this
                    );

                }
            );

        }
    );

}



/* ===================================
   NEWS SCROLL MOTION
=================================== */

const newsSection =
    document.querySelector(
        ".news"
    );


const newsTitle =
    document.querySelector(
        ".news_title"
    );


const newsCards =
    document.querySelector(
        ".news_cards"
    );


if (
    newsSection &&
    newsTitle &&
    newsCards
) {

    const newsMatchMedia =
        gsap.matchMedia();


    newsMatchMedia.add(
        "(min-width: 601px)",

        function() {

            const newsTimeline =
                gsap.timeline({

                    scrollTrigger: {

                        trigger:
                            newsSection,


                        start:
                            "top 95%",


                        end:
                            "top 10%",


                        scrub: 3,


                        invalidateOnRefresh:
                            true

                    }

                });


            newsTimeline.fromTo(
                newsTitle,

                {
                    x: -420,

                    opacity: 0.2
                },

                {
                    x: 0,

                    opacity: 1,

                    ease: "none"
                },

                0
            );


            newsTimeline.fromTo(
                newsCards,

                {
                    x: 700,

                    opacity: 0.2
                },

                {
                    x: 0,

                    opacity: 1,

                    ease: "none"
                },

                0
            );


            return function() {

                newsTimeline.kill();

            };

        }
    );

}



/* ===================================
   GLOBAL AOS
=================================== */

if (
    typeof AOS !==
    "undefined"
) {

    function setSemaAos(
        selector,
        animation,
        delayGap
    ) {

        const elements =
            document.querySelectorAll(
                selector
            );


        elements.forEach(
            function(element, index) {

                element.setAttribute(
                    "data-aos",
                    animation
                );


                element.setAttribute(
                    "data-aos-delay",
                    index * delayGap
                );

            }
        );

    }


    /* ===================================
       PROGRAM
    =================================== */

    setSemaAos(
        ".program_title > span",
        "fade-up",
        0
    );


    setSemaAos(
        ".program_title > h2",
        "fade-up",
        100
    );


    setSemaAos(
        ".program_title > p",
        "fade-up",
        200
    );


    setSemaAos(
        ".program_info > strong",
        "fade-up",
        0
    );


    setSemaAos(
        ".program_info > span",
        "fade-up",
        100
    );


    /* ===================================
       COLLECTION
    =================================== */

    setSemaAos(
        ".collection_sticky > span",
        "fade-up",
        0
    );


    setSemaAos(
        ".collection_sticky > h2",
        "fade-up",
        100
    );


    setSemaAos(
        ".collection_sticky > p",
        "fade-up",
        200
    );


    setSemaAos(
        ".collection_filter button",
        "fade-up",
        80
    );


    setSemaAos(
        ".collection_more",
        "fade-up",
        0
    );


    setSemaAos(
        ".collect_img",
        "fade-up",
        70
    );


    setSemaAos(
        ".collection_word",
        "fade-up",
        100
    );


    /* ===================================
       RESEARCH
    =================================== */

    setSemaAos(
        ".research_title > span",
        "fade-up",
        0
    );


    setSemaAos(
        ".research_title > h2",
        "fade-up",
        100
    );


    setSemaAos(
        ".research_title > p",
        "fade-up",
        200
    );




    /* ===================================
       VISIT
    =================================== */

    setSemaAos(
        ".visit_title > span",
        "fade-up",
        0
    );


    setSemaAos(
        ".visit_title > h2",
        "fade-up",
        100
    );


    setSemaAos(
        ".visit_title > p",
        "fade-up",
        200
    );


    setSemaAos(
        ".visit_map",
        "fade-up",
        0
    );


    /* ===================================
       NEWS
    =================================== */

    setSemaAos(
        ".news_title > h2",
        "fade-up",
        0
    );


    setSemaAos(
        ".news_title > p",
        "fade-up",
        150
    );


    setSemaAos(
        ".news_card_text h3",
        "fade-up",
        80
    );


   

    /* ===================================
       AOS INIT
    =================================== */

    AOS.init({

        duration: 1100,

        easing:
            "ease-out-cubic",

        offset: 70,

        once: true,

        mirror: false,

        anchorPlacement:
            "top-bottom"

    });


    window.addEventListener(
        "load",

        function() {

            AOS.refreshHard();

            ScrollTrigger.refresh();

        }
    );

}



/* ===================================
   LOADING
=================================== */

const semaLoadingPage =
    document.querySelector(
        "#loading"
    );


const semaLoadingLogo =
    document.querySelector(
        ".loading_logo"
    );


const semaLoadingLine =
    document.querySelector(
        ".loading_line"
    );


const semaLoadingTextLines =
    document.querySelectorAll(
        ".loading_text_line"
    );


if (
    semaLoadingPage &&
    semaLoadingLogo &&
    semaLoadingLine &&
    semaLoadingTextLines.length
) {

    /* ===================================
       AUTO PLAY PAUSE
    =================================== */

    clearInterval(
        bannerTimer
    );


    clearInterval(
        programTimer
    );


    /* ===================================
       BANNER TARGET
    =================================== */

    const semaOpeningBannerImage =
        document.querySelector(
            ".banner_slide.active .banner_img"
        );


    const semaOpeningBannerText =
        document.querySelector(
            ".banner_slide.active .banner_text"
        );


    /* ===================================
       TEXT SPLIT
    =================================== */

    semaLoadingTextLines.forEach(
        function(line) {

            const text =
                line.textContent.trim();


            line.textContent = "";


            Array.from(text).forEach(
                function(char) {

                    const charSpan =
                        document.createElement(
                            "span"
                        );


                    charSpan.className =
                        "loading_char";


                    charSpan.textContent =
                        char === " "
                            ? "\u00A0"
                            : char;


                    line.appendChild(
                        charSpan
                    );

                }
            );

        }
    );


    const semaLoadingChars =
        document.querySelectorAll(
            ".loading_char"
        );


    /* ===================================
       TIMELINE
    =================================== */

    const semaLoadingTimeline =
        gsap.timeline({

            defaults: {

                ease:
                    "power3.out"

            }

        });


    /* ===================================
       INITIAL
    =================================== */

    gsap.set(
        semaLoadingLogo,

        {
            y: 45,

            scale: 0.95,

            opacity: 0
        }
    );


    gsap.set(
        semaLoadingLine,

        {
            scaleX: 0
        }
    );


    gsap.set(
        semaLoadingChars,

        {
            y: 14,

            opacity: 0
        }
    );


    /* ===================================
       BANNER PREPARE
    =================================== */

    if (
        semaOpeningBannerImage
    ) {

        gsap.set(
            semaOpeningBannerImage,

            {
                scale: 1.08,

                filter:
                    "brightness(0.4)"
            }
        );

    }


    if (
        semaOpeningBannerText
    ) {

        gsap.set(
            semaOpeningBannerText,

            {
                y: 50,

                opacity: 0
            }
        );

    }


    /* ===================================
       LOGO SHOW
    =================================== */

    semaLoadingTimeline.to(
        semaLoadingLogo,

        {
            y: 0,

            scale: 1,

            opacity: 1,

            duration: 1.4,

            ease:
                "power4.out"
        }
    );


    /* ===================================
       LINE SHOW
    =================================== */

    semaLoadingTimeline.to(
        semaLoadingLine,

        {
            scaleX: 1,

            duration: 1,

            ease:
                "power3.inOut"
        },

        "-=0.45"
    );


    /* ===================================
       TEXT CHARACTER SHOW
    =================================== */

    semaLoadingTimeline.to(
        semaLoadingChars,

        {
            y: 0,

            opacity: 1,

            duration: 0.55,

            stagger: 0.055,

            ease:
                "power2.out"
        },

        "-=0.2"
    );


    /* ===================================
       HOLD
    =================================== */

    semaLoadingTimeline.to(
        {},

        {
            duration: 1.1
        }
    );


    /* ===================================
       CONTENT EXIT
    =================================== */

    semaLoadingTimeline.to(
        [
            semaLoadingLogo,
            semaLoadingLine,
            ".loading_text"
        ],

        {
            y: -20,

            opacity: 0,

            duration: 0.9,

            stagger: 0.05,

            ease:
                "power3.inOut"
        }
    );


    /* ===================================
       LOADING → BANNER
    =================================== */

    semaLoadingTimeline.to(
        semaLoadingPage,

        {
            opacity: 0,

            duration: 1.8,

            ease:
                "power2.inOut"
        }
    );


    /* ===================================
       BANNER IMAGE
    =================================== */

    if (
        semaOpeningBannerImage
    ) {

        semaLoadingTimeline.to(
            semaOpeningBannerImage,

            {
                scale: 1,

                filter:
                    "brightness(1)",

                duration: 2.2,

                ease:
                    "power3.out"
            },

            "-=1.75"
        );

    }


    /* ===================================
       BANNER TEXT
    =================================== */

    if (
        semaOpeningBannerText
    ) {

        semaLoadingTimeline.to(
            semaOpeningBannerText,

            {
                y: 0,

                opacity: 1,

                duration: 1.2,

                ease:
                    "power3.out"
            },

            "-=1"
        );

    }


    /* ===================================
       COMPLETE
    =================================== */

    semaLoadingTimeline.add(
        function() {

            semaLoadingPage
                .style.display =
                "none";


            document.body
                .classList
                .remove(
                    "is-loading"
                );


            /* SMOOTH SCROLL START */

            semaLenis.start();


            /* BANNER */

            restartBanner();


            /* PROGRAM */

            restartProgram();


            /* AOS */

            if (
                typeof AOS !==
                "undefined"
            ) {

                AOS.refreshHard();

            }


            /* GSAP */

            ScrollTrigger.refresh();

        }
    );

} else {

    /* 로딩 HTML이 없을 경우 */

    semaLenis.start();

}