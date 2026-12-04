<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import {
		advantages,
		beforeAfterComparisons,
		inspectionGroups,
		mechanics,
		testimonials,
		type InspectionGroup
	} from '#lib/data/serviceData.ts';

	let activeInspection = $state<InspectionGroup | null>(null);

	function openInspectionModal(group: InspectionGroup) {
		activeInspection = group;
	}

	function closeInspectionModal() {
		activeInspection = null;
	}

	function bookFromInspection() {
		closeInspectionModal();
		document.getElementById('reservasi')?.scrollIntoView({ behavior: 'smooth' });
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && activeInspection) {
			closeInspectionModal();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<section id="keunggulan" class="bg-blueprint-light border-b border-[#C2C0B9]/80 bg-[#EDECE9] py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div use:reveal={{ delay: 0 }} class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p class="text-xs font-bold tracking-widest text-[#404F29] uppercase">
					Standar Pengerjaan, Mekanik &amp; Ulasan
				</p>
				<h2 class="mt-2 text-2xl font-extrabold tracking-tight text-[#090C06] sm:text-4xl">
					Bento Standar Bengkel Modern &amp; Tim Bersertifikat
				</h2>
			</div>
			<p class="max-w-md text-sm leading-relaxed text-[#475569]">
				Setiap unit melewati 24 titik pemeriksaan sistematis. Klik kartu inspeksi di bawah untuk
				melihat rincian pemeriksaan tiap area.
			</p>
		</div>

		<!-- Bento Row 1: 24-Point Inspection + Before-After Comparison -->
		<div class="mt-10 grid gap-6 lg:grid-cols-12">
			<div use:reveal={{ delay: 0 }} class="rounded-3xl border border-[#C2C0B9] bg-white p-6 shadow-xs lg:col-span-7 sm:p-7">
				<div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDECE9] pb-4">
					<div>
						<span
							class="inline-block rounded-full bg-[#B91C1C] px-3 py-1 text-[11px] font-extrabold tracking-wider text-white uppercase"
						>
							SOP Bengkel Resmi
						</span>
						<h3 class="mt-2.5 text-xl font-extrabold text-[#090C06] sm:text-2xl">
							Standar 24 Titik Inspeksi Presisi
						</h3>
					</div>
					<div class="rounded-2xl bg-[#404F29] px-4 py-2.5 text-right text-white shadow-2xs">
						<span class="block text-[10px] font-bold tracking-wider text-[#E9F5D3] uppercase">
							Cakupan Cek
						</span>
						<span class="text-lg font-extrabold text-white tabular-nums">24 / 24 Titik</span>
					</div>
				</div>

				<div class="mt-5 grid gap-4 sm:grid-cols-2">
					{#each inspectionGroups as group (group.zone)}
						{@const isSelected = activeInspection?.zone === group.zone}
						<button
							type="button"
							onclick={() => openInspectionModal(group)}
							class="group cursor-pointer rounded-2xl border bg-white p-4 text-left transition-all duration-200 ease-out hover:-translate-y-1.5 hover:border-[#404F29]/50 hover:shadow-md active:scale-[0.98] {isSelected
								? '-translate-y-0.5 border-[#404F29] shadow-md ring-2 ring-[#404F29]/25'
								: 'border-[#C2C0B9]'}"
						>
							<div class="flex items-center justify-between gap-2">
								<h4 class="text-sm font-extrabold text-[#090C06] transition-colors group-hover:text-[#404F29]">
									{group.zone}
								</h4>
								<span
									class="rounded-md bg-[#EDECE9] px-2.5 py-0.5 text-[11px] font-semibold text-[#404F29] tabular-nums"
								>
									{group.pointsCount} Titik
								</span>
							</div>
							<ul class="mt-3 space-y-1.5">
								{#each group.items as item (item)}
									<li class="flex items-center gap-2 text-xs font-medium text-[#334155]">
										<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#404F29]"></span>
										<span>{item}</span>
									</li>
								{/each}
							</ul>
							<span
								class="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#404F29] opacity-80 transition-opacity group-hover:opacity-100"
							>
								Lihat detail SOP
								<svg viewBox="0 0 16 16" fill="currentColor" class="h-3 w-3" aria-hidden="true">
									<path
										fill-rule="evenodd"
										d="M2 8a.75.75 0 01.75-.75h8.69L8.22 4.03a.75.75 0 011.06-1.06l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 01-1.06-1.06l3.22-3.22H2.75A.75.75 0 012 8z"
										clip-rule="evenodd"
									/>
								</svg>
							</span>
						</button>
					{/each}
				</div>
			</div>

			<!-- Before vs After Service Comparison Bento Card -->
			<div
				use:reveal={{ delay: 90 }}
				class="flex flex-col justify-between rounded-3xl border border-[#C2C0B9] bg-white p-6 shadow-xs lg:col-span-5 sm:p-7"
			>
				<div>
					<div class="flex items-center justify-between gap-2">
						<span
							class="rounded-full bg-[#EDECE9] px-3 py-1 text-[11px] font-bold tracking-wider text-[#404F29] uppercase"
						>
							Sebelum vs Sesudah
						</span>
						<span class="text-xs font-bold text-[#B91C1C]">Hasil Terukur</span>
					</div>
					<h3 class="mt-3 text-xl font-extrabold text-[#090C06]">
						Dampak Nyata Setelah Servis di GarasiNusa
					</h3>

					<div class="mt-5 space-y-3.5">
						{#each beforeAfterComparisons as comp (comp.metric)}
							<div
								class="rounded-2xl border border-[#C2C0B9]/80 bg-[#EDECE9]/45 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#404F29]/45 hover:shadow-sm"
							>
								<div class="flex items-center justify-between gap-2">
									<span class="text-xs font-extrabold text-[#090C06] uppercase">
										{comp.metric}
									</span>
									<span
										class="rounded-full bg-[#A8B751]/30 px-2.5 py-0.5 text-[11px] font-extrabold text-[#404F29]"
									>
										{comp.gain}
									</span>
								</div>
								<div class="mt-2.5 grid grid-cols-2 gap-3 text-xs">
									<div class="rounded-lg bg-white p-2.5">
										<span class="block text-[10px] font-bold text-[#B91C1C] uppercase">
											Sebelum
										</span>
										<span class="mt-0.5 block font-medium text-[#475569]">{comp.before}</span>
									</div>
									<div class="rounded-lg border border-[#404F29]/25 bg-white p-2.5">
										<span class="block text-[10px] font-bold text-[#404F29] uppercase">
											Sesudah
										</span>
										<span class="mt-0.5 block font-bold text-[#090C06]">{comp.after}</span>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<!-- Bento Row 2: 3 Workshop Advantages -->
		<div class="mt-6 grid gap-5 md:grid-cols-3">
			{#each advantages as adv, idx (adv.id)}
				<article
					use:reveal={{ delay: idx * 60 }}
					class="flex flex-col justify-between rounded-2xl border border-[#C2C0B9] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1.5 hover:border-[#404F29]/50 hover:shadow-md"
				>
					<div>
						<div class="flex items-center justify-between gap-2">
							<span
								class="rounded-full bg-[#EDECE9] px-3 py-1 text-[11px] font-bold tracking-wider text-[#404F29] uppercase"
							>
								{adv.tag}
							</span>
							<span
								class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-[#A8B751]"
								aria-hidden="true"
							>
								{#if adv.icon === 'parts'}
									<svg
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.9"
										class="h-5 w-5"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
										/>
									</svg>
								{:else if adv.icon === 'transparent'}
									<svg
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.9"
										class="h-5 w-5"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
										/>
									</svg>
								{:else}
									<svg
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.9"
										class="h-5 w-5"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M5 13l4 4L19 7"
										/>
									</svg>
								{/if}
							</span>
						</div>

						<h3 class="mt-4 text-lg font-extrabold text-[#090C06]">{adv.title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-[#475569]">{adv.description}</p>
					</div>
				</article>
			{/each}
		</div>

		<!-- Bento Row 3: Certified Mechanics -->
		<div class="mt-6 grid gap-6 md:grid-cols-3">
			{#each mechanics as mech, index (mech.id)}
				<article
					use:reveal={{ delay: index * 60 }}
					class="overflow-hidden rounded-2xl border border-[#C2C0B9] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1.5 hover:border-[#0F172A] hover:shadow-md"
				>
					<div
						class="bg-blueprint-dark relative flex items-center justify-between border-b border-white/10 p-5 text-white {index === 0
							? 'bg-[#0F172A]'
							: index === 1
								? 'bg-[#18181B]'
								: 'bg-[#263218]'}"
					>
						<div class="flex items-center gap-3.5">
							<div
								class="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A8B751]/45 bg-white/10 text-lg font-extrabold tracking-wider text-white"
							>
								{mech.initials}
							</div>
							<div>
								<span
									class="inline-block rounded-full bg-[#A8B751]/25 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#A8B751] uppercase"
								>
									{mech.certification}
								</span>
								<h3 class="mt-1 text-base font-extrabold text-white">{mech.name}</h3>
							</div>
						</div>

						<span class="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200 tabular-nums">
							{mech.completedCount}
						</span>
					</div>

					<div class="p-5">
						<p class="text-sm font-bold text-[#404F29]">{mech.role}</p>

						<div class="mt-3">
							<span
								class="inline-block rounded-lg border border-[#C2C0B9]/80 bg-[#EDECE9]/70 px-2.5 py-1 text-xs font-semibold text-[#090C06]"
							>
								{mech.specialization}
							</span>
						</div>

						<p class="mt-3 border-t border-[#EDECE9] pt-3 text-xs font-medium text-[#475569]">
							{mech.experience}
						</p>
					</div>
				</article>
			{/each}
		</div>

		<!-- Bento Row 4: Customer Testimonials -->
		<div class="mt-6 grid gap-5 md:grid-cols-3">
			{#each testimonials as review, idx (review.id)}
				<article
					use:reveal={{ delay: idx * 60 }}
					class="flex flex-col justify-between rounded-2xl border border-[#C2C0B9] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#404F29]/50 hover:shadow-md"
				>
					<div>
						<div class="flex items-center justify-between gap-2">
							<span class="rounded-md bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-white">
								{review.bike}
							</span>
							<span class="inline-flex items-center gap-1 text-xs font-extrabold text-[#B91C1C]">
								<svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4" aria-hidden="true">
									<path
										d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
									/>
								</svg>
								{review.rating}
							</span>
						</div>

						<p class="mt-3 text-sm leading-relaxed text-[#334155]">
							"{review.quote}"
						</p>
					</div>

					<div class="mt-4 flex items-center justify-between border-t border-[#EDECE9] pt-3 text-xs">
						<span class="font-extrabold text-[#090C06]">{review.customer}</span>
						<span class="font-semibold text-[#404F29]">{review.packageUsed}</span>
					</div>
				</article>
			{/each}
		</div>
	</div>

	<!-- Inspection Detail Quick Pop-Up Modal -->
	{#if activeInspection}
		<div
			class="fixed inset-0 z-50 flex items-center justify-center bg-[#090C06]/60 p-4 backdrop-blur-xs"
			role="dialog"
			aria-modal="true"
			aria-labelledby="inspection-modal-title"
		>
			<div
				class="animate-ticket-reveal relative w-full max-w-md rounded-3xl border border-[#C2C0B9] bg-white p-6 shadow-2xl"
			>
				<div class="flex items-start justify-between gap-3 border-b border-[#EDECE9] pb-4">
					<div>
						<span
							class="inline-block rounded-full bg-[#EDECE9] px-3 py-1 text-[11px] font-bold text-[#404F29] uppercase"
						>
							Detail SOP • {activeInspection.pointsCount} Titik
						</span>
						<h3
							id="inspection-modal-title"
							class="mt-2 text-xl font-extrabold text-[#090C06]"
						>
							{activeInspection.zone}
						</h3>
					</div>
					<button
						type="button"
						onclick={closeInspectionModal}
						aria-label="Tutup detail inspeksi"
						class="cursor-pointer rounded-xl border border-[#C2C0B9] bg-[#EDECE9]/60 p-2 text-[#090C06] transition-colors hover:bg-[#090C06] hover:text-white active:scale-[0.98]"
					>
						<svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4">
							<path
								d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
							/>
						</svg>
					</button>
				</div>

				<ul class="mt-4 space-y-2.5">
					{#each activeInspection.items as item (item)}
						<li
							class="flex items-center gap-3 rounded-xl border border-[#C2C0B9]/70 bg-[#EDECE9]/45 px-3.5 py-2.5 text-sm font-semibold text-[#090C06]"
						>
							<span
								class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#404F29] text-white"
							>
								<svg viewBox="0 0 16 16" fill="currentColor" class="h-3 w-3">
									<path
										fill-rule="evenodd"
										d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z"
										clip-rule="evenodd"
									/>
								</svg>
							</span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>

				<p class="mt-4 text-xs leading-relaxed text-[#475569]">
					Semua titik di atas dicek langsung oleh mekanik bersertifikat dan dilampirkan pada
					laporan kondisi sebelum pengerjaan selesai.
				</p>

				<div class="mt-5 flex items-center justify-end gap-2.5">
					<button
						type="button"
						onclick={closeInspectionModal}
						class="cursor-pointer rounded-xl border border-[#C2C0B9] bg-white px-4 py-2.5 text-xs font-bold text-[#090C06] transition-all duration-150 hover:bg-[#EDECE9] active:scale-[0.98]"
					>
						Tutup
					</button>
					<button
						type="button"
						onclick={bookFromInspection}
						class="cursor-pointer rounded-xl bg-[#B91C1C] px-4 py-2.5 text-xs font-bold text-white transition-all duration-150 hover:bg-[#991B1B] active:scale-[0.98]"
					>
						Booking Inspeksi Ini
					</button>
				</div>
			</div>
		</div>
	{/if}
</section>
