frappe.ready(function () {
	function enhance_awesomplete(input) {
		const wrapper = input.closest(".awesomplete");
		if (!wrapper) return;

		const ul = wrapper.querySelector("ul");
		if (!ul) return;

		function reposition() {
			// Only act when dropdown is visible
			if (ul.hasAttribute("hidden")) return;

			const rect = input.getBoundingClientRect();

			ul.style.position = "fixed";
			ul.style.top = rect.bottom + "px";
			ul.style.left = rect.left + "px";
			ul.style.width = rect.width + "px";
			ul.style.zIndex = "100000";
		}

		input.addEventListener("input", reposition);
		input.addEventListener("focus", reposition);

		window.addEventListener("scroll", reposition, true);
		window.addEventListener("resize", reposition);
	}

	// Watch navbar search input
	const observer = new MutationObserver(() => {
		document.querySelectorAll('.navbar-search[type="text"]').forEach((input) => {
			if (!input.dataset.awesomeEnhanced) {
				input.dataset.awesomeEnhanced = "1";
				enhance_awesomplete(input);
			}
		});
	});

	observer.observe(document.body, {
		childList: true,
		subtree: true,
	});
});
