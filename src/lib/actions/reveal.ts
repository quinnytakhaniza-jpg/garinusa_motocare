export interface RevealOptions {
	delay?: number;
	threshold?: number;
}

/**
 * Svelte action for lightweight one-time scroll reveal with reduced-motion support.
 */
export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const delay = options.delay ?? 0;
	const threshold = options.threshold ?? 0.12;

	const prefersReduced =
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	node.classList.add('reveal-item');
	if (delay > 0) {
		node.style.transitionDelay = `${delay}ms`;
	}

	if (prefersReduced || typeof IntersectionObserver === 'undefined') {
		node.classList.add('is-visible');
		return {};
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('is-visible');
					observer.unobserve(node);
				}
			}
		},
		{
			threshold,
			rootMargin: '0px 0px -32px 0px'
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
