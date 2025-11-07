gsap.registerPlugin(ScrollTrigger, TextPlugin);

let sectionTitleMission = gsap.utils.toArray(".section-title-mission");
let sectionTitleMissionRed = gsap.utils.toArray(".section-title-mission-red");
let sectionTitleVision = gsap.utils.toArray(".section-title-vision");
let sectionTitleValue = gsap.utils.toArray(".section-title-value"); 
let leftColumn = document.querySelector(".left-column");
let rightColumn = document.querySelector(".right-column");

// Text animations that trigger at 16% and repeat

// MISSION title animation
ScrollTrigger.create({
  trigger: leftColumn,
  start: "top 70%",
  end: "bottom top",
  onEnter: () => {
    gsap.to(sectionTitleMission, {
      backgroundImage: "linear-gradient(45deg, #ffffffff 0%, #ffffffff 97%, #ffffffff 98%, #000000ff 99%, #ffffffff 100%)",
      duration: 2,
      ease: "power2.inOut",
    });
  },
  onLeave: () => {
    gsap.set(sectionTitleMission, {
      backgroundImage: "linear-gradient(45deg, #000000 0%, #000000 1%, #ffffffff 2%, #ffffffff 3%, #ffffff 100%)",
    });
  },
  onLeaveBack: () => {
    gsap.set(sectionTitleMission, {
      backgroundImage: "linear-gradient(45deg, #000000 0%, #000000 1%, #ffffffff 2%, #ffffffff 3%, #ffffff 100%)",
    });
  },
  onEnterBack: () => {
    gsap.to(sectionTitleMission, {
      backgroundImage: "linear-gradient(45deg, #ffffffff 0%, #ffffffff 97%, #ffffffff 98%, #000000ff 99%, #ffffffff 100%)",
      duration: 2,
      ease: "power2.inOut",
    });
  },
  markers: false
});

// VISION title animation
ScrollTrigger.create({
  trigger: leftColumn,
  start: "top 70%",
  end: "bottom top",
  onEnter: () => {
    gsap.to(sectionTitleVision, {
      backgroundImage: "linear-gradient(45deg, #ffffffff 0%, #ffffffff 97%, #ffffffff 98%, #000000ff 99%, #000000ff 100%)",
      duration: 2,
      ease: "power2.inOut",
      delay: 0.3,
    });
  },
  onLeave: () => {
    gsap.set(sectionTitleVision, {
      backgroundImage: "linear-gradient(45deg, #000000 0%, #000000 1%, #ffffffff 2%, #ffffffff 3%, #ffffff 100%)",
    });
  },
  onLeaveBack: () => {
    gsap.set(sectionTitleVision, {
      backgroundImage: "linear-gradient(45deg, #000000 0%, #000000 1%, #ffffffff 2%, #ffffffff 3%, #ffffff 100%)",
    });
  },
  onEnterBack: () => {
    gsap.to(sectionTitleVision, {
      backgroundImage: "linear-gradient(45deg, #ffffffff 0%, #ffffffff 97%, #ffffffff 98%, #000000ff 99%, #000000ff 100%)",
      duration: 2,
      ease: "power2.inOut",
      delay: 0.3,
    });
  },
  markers: false
});

// VALUE title animation
ScrollTrigger.create({
  trigger: leftColumn,
  start: "top 70%",
  end: "bottom top",
  onEnter: () => {
    gsap.to(sectionTitleValue, {
      backgroundImage: "linear-gradient(45deg, #e8e8e8 0%, #e8e8e8 97%, #e8e8e8 98%, #000000ff 99%, #e8e8e8 100%)",
      duration: 2,
      ease: "power2.inOut",
      delay: 0.6,
    });
  },
  onLeave: () => {
    gsap.set(sectionTitleValue, {
      backgroundImage: "linear-gradient(45deg, #000000 0%, #000000 1%, #e8e8e8 2%, #e8e8e8 3%, #e8e8e8 100%)",
    });
  },
  onLeaveBack: () => {
    gsap.set(sectionTitleValue, {
      backgroundImage: "linear-gradient(45deg, #000000 0%, #000000 1%, #e8e8e8 2%, #e8e8e8 3%, #e8e8e8 100%)",
    });
  },
  onEnterBack: () => {
    gsap.to(sectionTitleValue, {
      backgroundImage: "linear-gradient(45deg, #e8e8e8 0%, #e8e8e8 97%, #e8e8e8 98%, #000000ff 99%, #e8e8e8 100%)",
      duration: 2,
      ease: "power2.inOut",
      delay: 0.6,
    });
  },
  markers: false
});

const logo = document.querySelector(".animated-logo");

// Create timeline for the logo animation
let logoTimeline = gsap.timeline({
  paused: true,
});

// Drop animation with bounce
logoTimeline.to(logo, {
  y: leftColumn.offsetHeight - 20,  // Drop to bottom of left column
  duration: 1,
  ease: "bounce.out"
})
// Roll away animation
.to(logo, {
  x: window.innerWidth,  // Roll off screen to the right
  rotation: -720,        // 2 full rotations
  duration: 1.5,
  ease: "power1.inOut"
});

// Trigger the animation with reset capability
ScrollTrigger.create({
  trigger: leftColumn,
  start: "top 16%",
  end: "bottom top",  // When left column leaves viewport
  onEnter: () => {
    logoTimeline.restart();  // Play animation from start
  },
  onLeaveBack: () => {
    // Reset logo to initial position when scrolling back up
    gsap.set(logo, { y: 0, x: 0, rotation: 0 });
  },
  onLeave: () => {
    // Reset logo when left column leaves viewport (scrolling down)
    gsap.set(logo, { y: 0, x: 0, rotation: 0 });
  },
  onEnterBack: () => {
    // Play animation again when scrolling back into view
    logoTimeline.restart();
  },
  markers: false
});