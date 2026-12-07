const cardWrappers = gsap.utils.toArray(".card__wrapper");

cardWrappers.forEach((cardWrapper) => {
  ScrollTrigger.create({
    trigger: cardWrapper,
    toggleClass: "active",
    start: "top 90%",
    end: "top 5%",
  });
});
