const cinema = document.querySelector(".cinema");
if (typeof cinema.showModal === "function") {
	const video = cinema.querySelector("video");
	const fallback = cinema.querySelector("p");
	for (const film of document.querySelectorAll(".film")) {
		film.setAttribute("aria-haspopup", "dialog");
		film.addEventListener("click", (event) => {
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			cinema.querySelector("h2").textContent = film.dataset.title;
			fallback.hidden = true;
			fallback.querySelector("a").href = film.href;
			video.poster = film.querySelector("img").src;
			video.src = film.href;
			cinema.showModal();
			// Native controls remain available if the browser requires a second tap.
			video.play().catch(() => {});
		});
	}
	video.addEventListener("error", () => {
		fallback.hidden = false;
	});
	cinema.addEventListener("click", (event) => {
		if (event.target === cinema) cinema.close();
	});
	cinema.addEventListener("close", () => {
		video.pause();
		video.removeAttribute("src");
		video.load();
	});
}

const flakes = document.querySelector(".flakes");
for (let i = 0; i < 18; i += 1) {
	const flake = document.createElement("span");
	flake.className = "flake";
	flake.style.left = `${Math.random() * 100}%`;
	flake.style.opacity = String(0.35 + Math.random() * 0.55);
	const size = 4 + Math.random() * 6;
	flake.style.width = `${size}px`;
	flake.style.height = `${size}px`;
	flakes.appendChild(flake);
}

const motion = gsap.matchMedia();
motion.add(
	{
		reduce: "(prefers-reduced-motion: reduce)",
		wide: "(min-width: 801px)",
		ok: "(prefers-reduced-motion: no-preference)"
	},
	(context) => {
		if (context.conditions.reduce) {
			return;
		}
		gsap.from(".hero-copy > *", {
			y: 28,
			autoAlpha: 0,
			duration: 0.75,
			stagger: 0.1,
			ease: "power3.out"
		});
		if (context.conditions.wide) {
			gsap.to(".cover", {
				scale: 1.06,
				duration: 18,
				ease: "sine.inOut",
				repeat: -1,
				yoyo: true
			});
		}
		const reelSet = document.querySelector(".reel-set");
		gsap.to(".reel-track", {
			x: () => -(reelSet.offsetWidth + 20),
			duration: 32,
			ease: "none",
			repeat: -1
		});
		gsap.to(".flake", {
			y: () => window.innerHeight + 40,
			x: () => gsap.utils.random(-40, 40),
			duration: () => gsap.utils.random(7, 13),
			ease: "none",
			repeat: -1,
			delay: (index) => index * 0.35
		});
	}
);
