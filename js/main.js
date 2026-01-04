document.addEventListener('DOMContentLoaded', function () {
	const sections = document.querySelectorAll('.full-screen-section');
	let currentSectionIndex = 0;

	function updateActiveSection(index) {
		if (index >= 0 && index < sections.length) {
			sections.forEach((sec, i) => sec.classList.toggle('active', i === index));
			currentSectionIndex = index;
		}
	}

	window.addEventListener('wheel', function (event) {
		event.preventDefault();
		if (event.deltaY > 0) {
			updateActiveSection(currentSectionIndex + 1);
		} else {
			updateActiveSection(currentSectionIndex - 1);
		}
	});
});

function smoothScrollTo(target) {
	var targetElement = document.querySelector(target);
	if (!targetElement) return;

	var offsetTop = targetElement.offsetTop;

	window.scrollTo({
		top: offsetTop,
		behavior: 'smooth',
	});
}
