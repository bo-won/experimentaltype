/* 
   Each project lists its own image and video files, in the order shown.
   Listing every file means the browser asks only for files that exist,
   which makes the page load faster. To add or reorder, edit the list.
   (An empty "" slot still works the old way: it tries
   images/[project title]/[slot number].jpg, .png, .webp, .jpeg, then videos.)
   Optional per project:
   folder: a different folder name than the title (for "" slots)
   link:   a full web address (https://...) shows a "Project link"
   Videos (.mp4) play muted and looping while on screen; click one to pause
   or resume it. Keep images about 1600px tall at most so pages stay light. */
var IMAGE_EXTS = ["jpg", "png", "webp", "jpeg"];
var VIDEO_EXTS = ["mp4", "MP4", "mov"]; // MP4 = capital letters, for hosts that care

var PROJECTS = [
	{
		title: "Vocalphabet",
		members: ["Fiona Wang", "Amy Liu"],
		description:
			"An alphabet drawn by voice, shaped by the singer’s pitch and volume.",
		images: [
			"images/Vocalphabet/1.mp4",
			"images/Vocalphabet/2.jpg",
			"images/Vocalphabet/3.jpg",
			"images/Vocalphabet/4.png",
			"images/Vocalphabet/5.png",
			"images/Vocalphabet/6.jpg",
		],
		caption: "",
		link: "https://wangfiona.github.io/music-alphabet/",
	},
	{
		title: "Black Box",
		members: ["McKinley Keel-Atkins", "Jolyn He"],
		description:
			"A device that turns touch into a written alphabet, one letter at a time. Press the button, and a letter appears. Press again, and the next follows. But how does it work? The answer stays sealed inside the black box.",
		images: [
			"images/Black%20Box/1.mp4",
			"images/Black%20Box/2.jpg",
			"images/Black%20Box/3.jpg",
			"images/Black%20Box/4.jpg",
			"images/Black%20Box/5.jpg",
		],
		caption: "",
		link: "",
	},
	{
		title: "Nestype",
		members: ["Colin Kim", "Joshua Rivera"],
		description:
			"A typeface woven from twigs and birdsong. A live feed of natural bird sounds algorithmically builds a nest, and typing takes twigs from that nest and manifests them in letters.",
		images: [
			"images/Nestype/1.png",
			"images/Nestype/2.png",
			"images/Nestype/3.png",
			"images/Nestype/4.png",
			"images/Nestype/5.png",
			"images/Nestype/6.png",
		],
		caption: "",
		link: "https://joshua-rc.github.io/4053FinalB/song-nest/",
	},
	{
		title: "wisp",
		members: ["Betul Serra Tulu", "Keira Boone"],
		description:
			"An alphabet written in candle smoke. Each letter is a wisp captured from a rising plume, lifted from its backdrop with its delicate edges intact, and preserved as it drifts away from the flame.",
		images: [
			"images/wisp/1.png",
			"images/wisp/2.png",
			"images/wisp/3.png",
			"images/wisp/4.png",
			"images/wisp/5.png",
		],
		caption: "",
		link: "https://tinyurl.com/wisp26",
	},
	{
		title: "Fingerprint Type",
		members: ["Ashley Lam", "Vivian Guo"],
		description:
			"A drawing tool that combines identity with letter forms to create an individualized type specimen based on the fingerprint of each user.",
		images: [
			"images/Fingerprint%20Type/1.png",
			"images/Fingerprint%20Type/2.png",
			"images/Fingerprint%20Type/3.png",
			"images/Fingerprint%20Type/4.png",
			"images/Fingerprint%20Type/5.png",
			"images/Fingerprint%20Type/6.png",
		],
		caption: "",
		link: "https://tinyurl.com/fingerprint-type",
	},
	{
		title: "Hidden in Plain Light",
		members: ["Lanie Dela Pena", "Chengyu Li"],
		description:
			"Hidden in Plain Light is a drawing tool made from 3D-printed structures that project letterform shadows when illuminated by a point light source. Rotating the light source 90 degrees reveals a second letter. Though the 13 structures appear like gibberish from the front, two light sources reveal coherent, hidden letterforms.",
		images: [
			"images/Hidden%20in%20Plain%20Light/2.jpg",
			"images/Hidden%20in%20Plain%20Light/3.jpeg",
			"images/Hidden%20in%20Plain%20Light/4.jpg",
			"images/Hidden%20in%20Plain%20Light/5.jpeg",
			"images/Hidden%20in%20Plain%20Light/6.jpeg",
			"images/Hidden%20in%20Plain%20Light/1.jpg",
		],
		caption: "",
		link: "",
	},
	{
		title: "Choros",
		members: ["Natalie Tan", "Jessica Meza Sanchez"],
		description:
			"Choros is a collection of typefaces that translates bodily movements into letterforms. Drawing from five dance styles (Ballet Jazz, House, Locking, Krumping, and Waacking), it explores how distinct movement vocabularies and qualities such as sharpness, roundness, fluidity, and angularity shape each alphabet’s typographic identity.",
		images: [
			"images/Choros/1.mp4",
			"images/Choros/2.mp4",
			"images/Choros/3.mp4",
			"images/Choros/4.mp4",
			"images/Choros/5.mp4",
			"images/Choros/6.mp4",
		],
		caption: "",
		link: "https://tinyurl.com/chorostype",
	},
	{
		title: "StrumType",
		members: ["Jingjin Shi", "Remington Kim"],
		description:
			"A font vertically and horizontally decomposed, representing notes and creating a new form of sound-based communication. It takes a user-created set of 8 vertical lines, with sections of varying line-width, and maps them into notes on an octave starting at middle C.",
		images: [
			"images/StrumType/1.PNG",
			"images/StrumType/2.png",
			"images/StrumType/3.png",
			"images/StrumType/4.png",
		],
		caption: "",
		link: "https://remingtonkim.github.io/strumtype/",
	},
	{
		title: "Aerocil",
		members: ["Christian Tavera", "Emily Pan"],
		description:
			"A modular spray-can attachment that enters the user into the stylistic history of graffiti through interchangeable acrylic stencils.",
		images: [
			"images/Aerocil/1.jpg",
			"images/Aerocil/2.jpg",
			"images/Aerocil/3.jpg",
			"images/Aerocil/4.jpg",
			"images/Aerocil/5.jpg",
			"images/Aerocil/6.jpg",
		],
		caption: "",
		link: "",
	},
	{
		title: "A [Stamping] Tool for Letters",
		members: ["Serena X. Sara", "Alana L. Power"],
		description:
			"An interactive physical tool for constructing letterforms from primitive geometries within a basic grid system. Using a template and a handheld grid, users can insert rubber stamps in various combinations and orientations to create their own letterforms. The system provides enough constraint to promote visual cohesion while allowing for creative freedom and diversity in the resulting designs.",
		images: [
			"images/A%20%5BStamping%5D%20Tool%20for%20Letters/1.jpg",
			"images/A%20%5BStamping%5D%20Tool%20for%20Letters/2.jpg",
			"images/A%20%5BStamping%5D%20Tool%20for%20Letters/3.jpg",
		],
		caption: "",
		link: "",
	},
	{
		title: "Metro Type",
		members: ["Juliana K. Chinzorig", "Alianis Lopez"],
		description:
			"An interactive tool for creating letterforms within physical public transportation systems, showing the total distance and time to travel. Metro Type is part type design and part city guide, a way to explore a place by spelling your way through it.",
		images: [
			"images/Metro%20Type/1.mp4",
			"images/Metro%20Type/2.jpg",
			"images/Metro%20Type/3.jpg",
			"images/Metro%20Type/4.jpg",
			"images/Metro%20Type/5.jpg",
			"images/Metro%20Type/6.jpg",
		],
		caption: "",
		link: "https://tinyurl.com/metro-type",
	},
];

var pad = function (n) {
	return (n < 10 ? "0" : "") + n;
};
var esc = function (s) {
	return String(s).replace(/[&<>"]/g, function (c) {
		return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
	});
};

/* "#t=0.001" makes Safari draw the first frame instead of a blank box */
var FRAME = "#t=0.001";
var isVideo = function (s) {
	return new RegExp("\\.(" + VIDEO_EXTS.join("|") + ")(\\?.*)?$", "i").test(s);
};

var out = "";
PROJECTS.forEach(function (p, k) {
	var n = pad(k + 1);
	var folder = p.folder || p.title;
	var figs = p.images
		.slice(0, 6)
		.map(function (src, m) {
			var base = "images/" + encodeURIComponent(folder) + "/" + (m + 1);
			var alt = esc(p.title) + " " + (m + 1);
			if (src && isVideo(src))
				return (
					'<div class="fig"><video muted loop playsinline preload="metadata" src="' +
					esc(src) +
					FRAME +
					'" aria-label="' +
					alt +
					'"></video></div>'
				);
			var img = src
				? '<img loading="lazy" decoding="async" src="' + esc(src) + '"'
				: '<img loading="lazy" decoding="async" src="' +
					base +
					"." +
					IMAGE_EXTS[0] +
					'" data-base="' +
					base +
					'" data-i="0"';
			return '<div class="fig">' + img + ' alt="' + alt + '"></div>';
		})
		.join("");
	var names = p.members
		.map(function (m) {
			return '<span class="r">' + esc(m) + "</span>";
		})
		.join(", ");

	out +=
		'<article class="project grid" id="p' +
		n +
		'">' +
		'<div class="col c1">' +
		'<div class="title">' +
		esc(p.title) +
		"</div>" +
		'<div class="group">By ' +
		names +
		"</div>" +
		'<p class="desc">' +
		esc(p.description) +
		"</p>" +
		(p.link && /^https?:\/\//i.test(p.link)
			? '<div class="link"><a href="' +
				esc(p.link) +
				'" target="_blank" rel="noopener">Project link ↗</a></div>'
			: "") +
		"</div>" +
		'<div class="col c25"><div class="gallery">' +
		figs +
		"</div>" +
		'<div class="cap">' +
		esc(p.caption) +
		"</div></div>" +
		"</article>";
});
document.getElementById("projects").innerHTML = out;

/* Table of contents at the top: one numbered entry per group, linking to its project */
var toc = document.getElementById("toc");
if (toc)
	toc.innerHTML = PROJECTS.map(function (p, k) {
		return (
			'<li><a href="#p' +
			pad(k + 1) +
			'"><span class="n">' +
			pad(k + 1) +
			"</span><span>" +
			p.members.map(esc).join(" &amp; ") +
			"</span></a></li>"
		);
	}).join("");

/* Troubleshooting: open the page with ?debug on the end of the address
   (e.g. index.html?debug) and look in the browser console. */
var DEBUG = /[?&]debug\b/.test(location.search);
var log = function () {
	if (DEBUG)
		console.log.apply(
			console,
			["[gallery]"].concat([].slice.call(arguments)),
		);
};
var diagnose = function (base) {
	if (!window.fetch) return;
	VIDEO_EXTS.forEach(function (x) {
		var u = base + "." + x;
		fetch(u, { method: "HEAD" })
			.then(function (r) {
				if (r.ok)
					console.warn(
						"[gallery] " +
							u +
							" exists (" +
							(r.headers.get("content-type") || "unknown type") +
							") but the browser could not play it. Re-encode it as H.264.",
					);
			})
			.catch(function () {});
	});
};

var projectsEl = document.getElementById("projects");

/* Videos play (muted, looping) while on screen and pause when scrolled away.
   Click one to pause or resume it. */
var io =
	"IntersectionObserver" in window
		? new IntersectionObserver(
				function (entries) {
					entries.forEach(function (en) {
						var v = en.target;
						if (!en.isIntersecting) return v.pause();
						if (v.dataset.userPaused) return;
						var pr = v.play();
						// if the browser refuses to autoplay (Safari Low Power Mode, "Never Auto-Play"), show controls
						if (pr && pr.catch)
							pr.catch(function (err) {
								if (!err || err.name !== "NotAllowedError") return;
								log("autoplay blocked");
								v.controls = true;
							});
					});
				},
				{ threshold: 0.25 },
			)
		: null;
var watch = function (v) {
	v.muted = true;
	if (io) io.observe(v);
	else v.autoplay = true;
};
var makeVideo = function (src, label, base) {
	var v = document.createElement("video");
	v.muted = true;
	v.loop = true;
	v.playsInline = true;
	v.preload = "metadata";
	v.setAttribute("muted", "");
	v.setAttribute("playsinline", "");
	v.setAttribute("aria-label", label || "");
	v.setAttribute("data-base", base);
	v.setAttribute("data-v", "0");
	v.src = src + FRAME;
	return v;
};

/* A loaded image or video sets its box to its own aspect ratio (the box
   height is fixed in CSS, so the width follows). */
var markLoaded = function (el) {
	var fig = el.parentNode;
	var w = el.naturalWidth || el.videoWidth;
	var h = el.naturalHeight || el.videoHeight;
	if (!fig || !w || !h) return;
	fig.style.setProperty("--ar", w / h);
	fig.classList.add("loaded");
};
projectsEl.addEventListener(
	"load",
	function (e) {
		if (e.target.tagName === "IMG") markLoaded(e.target);
	},
	true,
);
["loadedmetadata", "loadeddata", "canplay", "playing"].forEach(function (evt) {
	projectsEl.addEventListener(
		evt,
		function (e) {
			if (e.target.tagName !== "VIDEO") return;
			if (evt === "loadedmetadata")
				log(
					"video ready:",
					e.target.currentSrc,
					e.target.videoWidth + "x" + e.target.videoHeight,
				);
			markLoaded(e.target);
		},
		true,
	);
});

/* A missing file: try the next image type; after the last one, try a video
   with the same number; if that is missing too, remove the box entirely. */
projectsEl.addEventListener(
	"error",
	function (e) {
		var el = e.target;
		var base = el.getAttribute("data-base");
		if (el.tagName === "IMG") {
			var i = parseInt(el.getAttribute("data-i"), 10) + 1;
			if (base && i < IMAGE_EXTS.length) {
				el.setAttribute("data-i", i);
				el.src = base + "." + IMAGE_EXTS[i];
			} else if (base && VIDEO_EXTS.length) {
				var v = makeVideo(
					base + "." + VIDEO_EXTS[0],
					el.getAttribute("alt"),
					base,
				);
				el.parentNode.replaceChild(v, el);
				watch(v);
			} else {
				el.parentNode.remove();
			}
		} else if (el.tagName === "VIDEO") {
			var j = parseInt(el.getAttribute("data-v"), 10) + 1;
			if (base && j < VIDEO_EXTS.length) {
				el.setAttribute("data-v", j);
				el.src = base + "." + VIDEO_EXTS[j] + FRAME;
			} else {
				if (DEBUG && base) diagnose(base);
				el.parentNode.remove();
			}
		}
	},
	true,
);

projectsEl.addEventListener("click", function (e) {
	var v = e.target;
	if (v.tagName !== "VIDEO") return;
	if (v.controls) return; // native controls (shown when autoplay is blocked) handle clicks themselves
	if (v.paused) {
		delete v.dataset.userPaused;
		v.play();
	} else {
		v.dataset.userPaused = "1";
		v.pause();
	}
});

Array.prototype.forEach.call(
	projectsEl.querySelectorAll("video"),
	function (v) {
		watch(v);
		if (v.readyState >= 1) markLoaded(v);
	},
);
Array.prototype.forEach.call(
	projectsEl.querySelectorAll("img"),
	function (img) {
		if (img.complete && img.naturalWidth) markLoaded(img);
	},
);
