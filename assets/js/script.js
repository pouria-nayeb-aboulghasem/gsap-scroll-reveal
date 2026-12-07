const cardWrappers = gsap.utils.toArray(".card__wrapper");

cardWrappers.forEach((cardWrapper) => {
  ScrollTrigger.create({
    trigger: cardWrapper,
    toggleClass: "active",
    start: "top 95%",
    end: "top 5%",
  });
});
