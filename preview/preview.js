(function () {
  const ART = "../public/art/";
  const pages = [
    {
      image: ART + "couple-lantern.jpg",
      caption: "Christmas week. The Lantern is still a promise, not a case.",
      speaker: "PIPER SAGE",
      line: "If this is a gift, it is a strange one. If it is a case, it already has my name on it."
    },
    {
      image: ART + "piper-tiger-home.jpg",
      caption: "The apartment is quiet enough to hear a page turn.",
      speaker: "PIPER SAGE",
      line: "I do not skip endings. I read them twice: once for the plot, and once for the lie."
    },
    {
      image: ART + "tiger-portrait.jpg",
      caption: "Tiger, partner, critic, and self-appointed inspector of ribbons.",
      speaker: "TIGER",
      line: "I have already decided the butler did it. I am usually wrong, and never sorry."
    },
    {
      image: ART + "piper-sage-portrait.jpg",
      caption: "Piper Sage, before the night turns.",
      speaker: "PIPER SAGE",
      line: "I read endings twice. Once for the plot, and once for the person who hoped I would miss the lie."
    },
    {
      image: ART + "couple-comic.jpg",
      caption: "Big Dog arrives with two coffees and a theory.",
      speaker: "BIG DOG",
      line: "You notice what other people walk past. That is why I bring you the locked windows."
    },
    {
      image: ART + "big-dog-portrait.jpg",
      caption: "The client, the coffee, the man who waits across the street.",
      speaker: "BIG DOG",
      line: "If I bring you a locked window, it is because I trust you more than I trust my own nerve."
    },
    {
      image: ART + "splash-door.jpg",
      caption: "The Lantern Bookshop is their Christmas place.",
      speaker: "PIPER SAGE",
      line: "Last year Tiger slept on the window velvet until Helen pretended not to see. This year the shop will read Vale's lost last chapter. I promised Tiger the window seat."
    },
    {
      image: ART + "shop-window-collar.jpg",
      caption: "The collar is still in the window. The reading is tomorrow night.",
      speaker: "TIGER",
      line: "I want the window seat. After that, the night can do what it likes."
    }
  ];

  const bg = document.getElementById("bg");
  const hero = document.getElementById("hero");
  const caption = document.getElementById("caption");
  const who = document.getElementById("who");
  const line = document.getElementById("line");
  const count = document.getElementById("count");
  const next = document.getElementById("next");
  const prev = document.getElementById("prev");
  const nav = document.getElementById("nav");
  const panel = document.getElementById("panel");
  let i = 0;

  function render() {
    const page = pages[i];
    bg.style.backgroundImage = `url("${page.image}")`;
    hero.src = page.image;
    hero.alt = page.caption;
    caption.textContent = page.caption;
    who.textContent = page.speaker;
    line.textContent = page.line;
    count.textContent = `${i + 1} / ${pages.length}`;
    prev.hidden = i === 0;
    nav.classList.toggle("has-prev", i > 0);
    next.textContent = i === pages.length - 1 ? "End of preview" : "Turn the page";
    next.disabled = i === pages.length - 1;
    panel.style.animation = "none";
    panel.offsetHeight;
    panel.style.animation = "";
  }

  next.onclick = () => {
    if (i < pages.length - 1) {
      i += 1;
      render();
    }
  };
  prev.onclick = () => {
    if (i > 0) {
      i -= 1;
      render();
    }
  };

  render();
})();
