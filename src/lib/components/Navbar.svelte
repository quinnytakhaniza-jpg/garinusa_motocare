<script lang="ts">
	import { navItems } from '#lib/data/serviceData.ts';

	let mobileMenuOpen = $state(false);

	function closeMenu() {
		mobileMenuOpen = false;
	}
</script>

<header
	class="sticky top-0 z-50 border-b border-white/10 bg-[#0B1008]/90 text-white backdrop-blur-md"
>
	<div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
		<a
			href="#top"
			onclick={closeMenu}
			class="group flex items-center gap-3 focus:outline-none"
			aria-label="Beranda GarasiNusa MotoCare"
		>
			<span
				class="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A8B751]/40 bg-[#404F29]/55 text-[#A8B751] shadow-xs transition-transform duration-200 group-hover:scale-105"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					class="h-5 w-5"
					aria-hidden="true"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
					/>
				</svg>
			</span>
			<span class="text-sm font-extrabold tracking-[0.08em] text-white uppercase sm:text-base">
				GarasiNusa <span class="font-pixel text-[#B7CB54]">MotoCare</span>
			</span>
		</a>

		<nav class="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					class="text-xs font-semibold tracking-wide text-white/80 transition-colors hover:text-[#B7CB54] xl:text-sm"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="hidden items-center gap-2.5 lg:flex">
			<a
				href="#jadwal"
				class="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 active:scale-[0.98]"
			>
				Cek Slot Pit
			</a>
			<a
				href="#reservasi"
				class="rounded-full bg-[#B91C1C] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#991B1B] active:scale-[0.98]"
			>
				Booking Servis
			</a>
		</div>

		<button
			type="button"
			class="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 lg:hidden"
			aria-expanded={mobileMenuOpen}
			aria-controls="mobile-nav"
			aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
		>
			{#if mobileMenuOpen}
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
					<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
				</svg>
			{:else}
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
					<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
				</svg>
			{/if}
		</button>
	</div>

	{#if mobileMenuOpen}
		<div id="mobile-nav" class="border-t border-white/10 bg-[#0B1008] px-4 py-4 lg:hidden">
			<nav class="flex flex-col gap-1.5" aria-label="Navigasi mobile">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						onclick={closeMenu}
						class="rounded-lg px-3 py-2 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-[#B7CB54]"
					>
						{item.label}
					</a>
				{/each}
				<div class="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
					<a
						href="#jadwal"
						onclick={closeMenu}
						class="rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-center text-sm font-semibold text-white"
					>
						Cek Slot Pit
					</a>
					<a
						href="#reservasi"
						onclick={closeMenu}
						class="rounded-full bg-[#B91C1C] px-4 py-2.5 text-center text-sm font-bold text-white"
					>
						Booking Servis
					</a>
				</div>
			</nav>
		</div>
	{/if}
</header>
