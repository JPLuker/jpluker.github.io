const printButton = document.getElementById("print");
if (printButton) { printButton.hidden = false; printButton.addEventListener("click", () => window.print()); }

const opening = document.getElementById("opening");
const bar = document.querySelector(".top");
const projects = document.getElementById("projects");

if (opening && bar && projects) {
  const root = document.documentElement;
  const resumeLink = bar.querySelector('a[href="#resume"]');
  const projectsLink = bar.querySelector('a[href="#projects"]');
  let pending = false;
  const update = () => {
    pending = false;
    root.classList.toggle("past-opening", opening.getBoundingClientRect().bottom <= 0);
    const inProjects = projects.getBoundingClientRect().top <= bar.offsetHeight + 24;
    const selected = inProjects ? projectsLink : resumeLink;
    const other = inProjects ? resumeLink : projectsLink;
    if (!selected.hasAttribute("aria-current")) selected.setAttribute("aria-current", "location");
    if (other.hasAttribute("aria-current")) other.removeAttribute("aria-current");
  };
  const queue = () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  };
  root.classList.add("scroll-nav");
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("pageshow", update);
  addEventListener("hashchange", queue);
  update();
}
