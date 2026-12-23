(function () {
  const ART = "../public/art/";
  const pages = [
    {
      image: ART + "piper-sage-portrait.jpg",
      caption: "Christmas week. Piper Sage is a private detective.",
      speaker: "PIPER SAGE",
      line: "My name is Piper Sage. I take the cases that do not sit right. I read endings twice: once for the plot, and once for the lie."
    },
    {
      image: ART + "piper-tiger-home.jpg",
      caption: "Tiger is her partner. He cannot talk. He notices everything.",
      speaker: "TIGER",
      line: "I inspect ribbons, motives, and breakfast. I have already decided the butler did it. I am usually wrong, and never sorry."
    },
    {
      image: ART + "couple-comic.jpg",
      caption: "Big Dog is the man she loves. He brings coffee, and sometimes a locked window.",
      speaker: "BIG DOG",
      line: "You notice what other people walk past. That is why I bring you the hard cases."
    },
    {
      image: ART + "big-dog-portrait.jpg",
      caption: "When a window looks wrong, he brings it to her.",
      speaker: "BIG DOG",
      line: "If I bring you a locked window, it is because I trust your eye."
    },
    {
      image: ART + "couple-lantern.jpg",
      caption: "Piper, Big Dog, and Tiger. Christmas week still belongs to the three of them.",
      speaker: "PIPER SAGE",
      line: "If this is a gift, it is a strange one. If it is a case, it already has my name on it."
    },
    {
      image: ART + "splash-door.jpg?v=prev6",
      caption: "The Lantern Bookshop is their Christmas place. Helen Voss owns it. Mara Ellison closes it.",
      speaker: "PIPER SAGE",
      line: "Last year Tiger slept on the window velvet until Helen pretended not to see. I promised Tiger the window seat again."
    },
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "The shop's famous book is The Midnight Collar. The last chapter was lost.",
      speaker: "PIPER SAGE",
      line: "Tomorrow night the Lantern will read Vale's lost last chapter. Shop legend says he hid it with his cat's collar."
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
