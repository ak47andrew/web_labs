const track = document.querySelector(".slider-track");
const buttons = document.querySelectorAll(".slider-btn");

// This isn't a GP shit, I'm not checking for shit

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const dir = Number(btn.dataset.dir);
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const atStart = track.scrollLeft <= 2;  // 2 pixel margin jic we have some weird presition fuckery going on

    // wrap around at the edges
    if (dir > 0 && atEnd) return track.scrollTo({ left: 0 });
    // Absolute hack of hacks incoming! I guess browser limits it to the correct place, so we just slam this thing to the most right we have
    if (dir < 0 && atStart) return track.scrollTo({ left: track.scrollWidth });

    track.scrollBy({ left: dir * track.clientWidth });
  });
});
