<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import { servicePackages } from '#lib/data/serviceData.ts';

	interface Props {
		selectedPackageId?: string;
		onSelectService?: (packageId: string) => void;
	}

	let { selectedPackageId = servicePackages[0]?.id ?? 'servis-ringan', onSelectService }: Props =
		$props();

	function handleSelect(packageId: string) {
		onSelectService?.(packageId);
		const el = document.getElementById('reservasi');
		el?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<section id="layanan" class="bg-blueprint-light border-b border-[#C2C0B9]/80 bg-[#EDECE9] py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div use:reveal={{ delay: 0 }} class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p class="text-xs font-bold tracking-widest text-[#404F29] uppercase">
					Paket Layanan &amp; Transparansi Jasa
				</p>
				<h2 class="mt-2 text-2xl font-extrabold tracking-tight text-[#090C06] sm:text-4xl">
					Paket Servis Terukur untuk Performa Harian &amp; Sport
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-[#090C06]/75">
				Pilih paket perawatan sesuai kebutuhan motor Anda. Klik <strong>Pilih Paket Ini</strong>
				untuk langsung mengisi formulir reservasi di bawah.
			</p>
		</div>

		<div class="mt-10 grid gap-6 md:grid-cols-2">
			{#each servicePackages as pkg, index (pkg.id)}
				{@const isSelected = selectedPackageId === pkg.id}
				<article
					use:reveal={{ delay: index * 60 }}
					class="group relative flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-lg {isSelected
						? 'border-[#B91C1C] ring-2 ring-[#B91C1C]/30'
						: pkg.isPopular
							? 'border-[#B91C1C]/60 ring-1 ring-[#B91C1C]/20'
							: 'border-[#C2C0B9] hover:border-[#404F29]'}"
				>
					<div>
						<div class="flex flex-wrap items-center justify-between gap-3">
							<div class="flex items-center gap-3">
								<span
									class="flex h-11 w-11 items-center justify-center rounded-xl transition-colors {pkg.isPopular
										? 'bg-[#B91C1C] text-white'
										: 'bg-[#0F172A] text-[#A8B751]'}"
								>
									{#if pkg.icon === 'tuneup'}
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="1.9"
											class="h-5 w-5"
											aria-hidden="true"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
											/>
										</svg>
									{:else if pkg.icon === 'oil'}
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="1.9"
											class="h-5 w-5"
											aria-hidden="true"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M12 3.25C12 3.25 6.5 9.5 6.5 14a5.5 5.5 0 0011 0c0-4.5-5.5-10.75-5.5-10.75z"
											/>
											<path stroke-linecap="round" d="M9.5 14.5a2.5 2.5 0 002.5 2.5" />
										</svg>
									{:else if pkg.icon === 'cvt'}
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="1.9"
											class="h-5 w-5"
											aria-hidden="true"
										>
											<circle cx="8" cy="12" r="4" />
											<circle cx="17" cy="12" r="2.5" />
											<path stroke-linecap="round" d="M8 8l9 1.5M8 16l9-1.5" />
										</svg>
									{:else}
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="1.9"
											class="h-5 w-5"
											aria-hidden="true"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
											/>
										</svg>
									{/if}
								</span>

								<span
									class="rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase {pkg.isPopular
										? 'bg-[#B91C1C] text-white shadow-xs'
										: 'border border-[#404F29]/25 bg-[#A8B751]/25 text-[#404F29]'}"
								>
									{pkg.badge}
								</span>
							</div>

							<span
								class="inline-flex items-center gap-1.5 rounded-lg border border-[#C2C0B9]/80 bg-[#EDECE9]/70 px-2.5 py-1 text-xs font-bold text-[#090C06]"
							>
								<svg
									viewBox="0 0 20 20"
									fill="none"
									stroke="currentColor"
									stroke-width="1.8"
									class="h-3.5 w-3.5 text-[#404F29]"
									aria-hidden="true"
								>
									<circle cx="10" cy="10" r="7.5" />
									<path stroke-linecap="round" d="M10 6v4l2.5 1.5" />
								</svg>
								{pkg.duration}
							</span>
						</div>

						<div class="mt-5 flex flex-wrap items-baseline justify-between gap-3">
							<div class="max-w-sm">
								<h3 class="text-xl font-extrabold text-[#090C06]">{pkg.title}</h3>
								<p class="mt-1 text-sm font-medium text-[#404F29]">{pkg.subtitle}</p>
							</div>
							<div class="text-right">
								<span class="block text-[10px] font-bold tracking-wider text-[#090C06]/55 uppercase">
									Mulai Dari
								</span>
								<span class="text-2xl font-extrabold text-[#090C06] tabular-nums">
									{pkg.price}
								</span>
							</div>
						</div>

						<ul class="mt-5 space-y-2.5 border-t border-[#EDECE9] pt-4">
							{#each pkg.checks as check (check)}
								<li class="flex items-start gap-2.5 text-sm text-[#090C06]/85">
									<span
										class="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#404F29] text-white"
									>
										<svg viewBox="0 0 16 16" fill="currentColor" class="h-2.5 w-2.5">
											<path
												fill-rule="evenodd"
												d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z"
												clip-rule="evenodd"
											/>
										</svg>
									</span>
									<span>{check}</span>
								</li>
							{/each}
						</ul>
					</div>

					<div
						class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDECE9] pt-4"
					>
						<span class="text-xs font-semibold text-[#090C06]/65">
							Ideal untuk: <strong class="text-[#090C06]">{pkg.recommendedFor}</strong>
						</span>

						<button
							type="button"
							onclick={() => handleSelect(pkg.id)}
							class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-150 active:scale-[0.98] {pkg.isPopular || isSelected
								? 'bg-[#B91C1C] hover:bg-[#991B1B]'
								: 'bg-[#0F172A] hover:bg-[#B91C1C]'}"
						>
							{isSelected ? 'Paket Terpilih' : 'Pilih Paket Ini'}
							<svg viewBox="0 0 20 20" fill="currentColor" class="h-3.5 w-3.5" aria-hidden="true">
								<path
									fill-rule="evenodd"
									d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
									clip-rule="evenodd"
								/>
							</svg>
						</button>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
