// Add animation classes on scroll
frappe.ready(function () {
	// Add animation to page title
	setTimeout(function () {
		$(".page-title").addClass("animate");
		$("h1").addClass("animated-heading");
	}, 500);

	// Add hover animations to all buttons
	$(".btn-primary").addClass("btn-pulse");
	$(".btn-success").addClass("btn-float");

	// Add scroll animations
	$(window).scroll(function () {
		$(".scroll-animate").each(function () {
			var elementTop = $(this).offset().top;
			var elementBottom = elementTop + $(this).outerHeight();
			var viewportTop = $(window).scrollTop();
			var viewportBottom = viewportTop + $(window).height();

			if (elementBottom > viewportTop && elementTop < viewportBottom) {
				$(this).addClass("visible");
			}
		});
	});

	// Trigger scroll check on load
	$(window).trigger("scroll");

	// Add click animation to buttons
	$(".btn").on("click", function () {
		$(this).addClass("animate-bounce");
		setTimeout(() => {
			$(this).removeClass("animate-bounce");
		}, 800);
	});

	// Add loading animation to form submissions
	$("form").on("submit", function () {
		$(this).find(".btn-primary").addClass("loading");
	});
});
