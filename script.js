function pageOneAnimation(){
     var tl = gsap.timeline();

 tl.from("nav h1, nav h4, nav button",{
    duration: 0.5,
    y: -40,
    delay: 1,
    opacity: 0,
    // ease: "power2.out",
    stagger: 0.15
 }); 

 tl.from(".center-part1 h1",{
    x: -200,
    duration: 0.6,
    opacity: 0,
    delay: 0.5

 })
 tl.from(".center-part1 p",{
    x: -100,
    duration: 0.4,
    opacity: 0

 })
 tl.from(".center-part1 button",{
    duration: 0.5,
    opacity: 0
 })
 tl.from(".center-part2 img",{
    duration: 0.4,
    opacity: 0
 }, "-=0.2")

 tl.from(".section1bottom img",{
    duration: 0.6,
    opacity: 0,
    y:30,
    stagger: 0.15
 })

};
pageOneAnimation();

function pageTwoAnimation(){
    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".section2",
            scroller: "body",
            start: "top 50%",
            end: "top -75%",
            scrub: 2,
        }
    })

    tl2.from(".services", {
        duration: 0.5,
        y: 30,
        opacity: 0
    })
};

pageTwoAnimation();