<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import {
		bikeCategories,
		formatRupiah,
		scheduleCategories,
		scheduleSlots,
		servicePackages,
		type BikeCategoryId,
		type ScheduleCategory
	} from '#lib/data/serviceData.ts';

	interface Props {
		selectedPackageId?: string;
		onSelectSlot?: (time: string, sampleBike?: string) => void;
		onSelectCalculatedPackage?: (packageId: string, sampleBike: string) => void;
	}

	let {
		selectedPackageId = servicePackages[0]?.id ?? 'servis-ringan',
		onSelectSlot,
		onSelectCalculatedPackage
	}: Props = $props();

	let selectedBikeId = $state<BikeCategoryId>('matic');
	let selectedCategory = $state<ScheduleCategory>('Semua');
	let toastMessage = $state<string | null>(null);
	let toastTimer: ReturnType<typeof setTimeout> | null = null;

	const activeBike = $derived(
		bikeCategories.find((b) => b.id === selectedBikeId) ?? bikeCategories[0]
	);

	const calculatedPackages = $derived(
		servicePackages.map((pkg) => {
			const adjustedPrice = Math.max(55000, pkg.priceNumeric + activeBike.surcharge);
			const adjustedMinutes = Math.max(20, pkg.durationMinutes + activeBike.extraMinutes);
			return {
				...pkg,
				estimatedPrice: formatRupiah(adjustedPrice),
				estimatedDuration: `${adjustedMinutes} Menit`,
				displayTitle: pkg.id === 'servis-cvt-rem' ? activeBike.cvLabel : pkg.title
			};
		})
	);

	const filteredSlots = $derived(
		selectedCategory === 'Semua'
			? scheduleSlots
			: scheduleSlots.filter((slot) => slot.category === selectedCategory)
	);

	function showQuickToast(message: string) {
		toastMessage = message;
		if (toastTimer) clearTimeout(toastTimer);
		toastTimer = setTimeout(() => {
			toastMessage = null;
		}, 3200);
	}

	function handleReserveSlot(time: string) {
		onSelectSlot?.(time, activeBike.sampleModel);
		showQuickToast(`Slot ${time} dipilih untuk ${activeBike.sampleModel}`);
		document.getElementById('reservasi')?.scrollIntoView({ behavior: 'smooth' });
	}

	function handlePickEstimated(packageId: string, title: string, price: string) {
		onSelectCalculatedPackage?.(packageId, activeBike.sampleModel);
		showQuickToast(`${title} (${price}) siap dibooking`);
		document.getElementById('reservasi')?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<section id="jadwal" class="bg-blueprint-light border-b border-[#C2C0B9]/80 bg-[#EDECE9] py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<!-- Interactive Cost Simulator Card (Clean High-Contrast Light) -->
		<div use:reveal={{ delay: 0 }} class="rounded-3xl border border-[#C2C0B9] bg-white p-6 shadow-xs sm:p-8">
			<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
				<div>
					<span
						class="inline-flex items-center gap-2 rounded-full border border-[#404F29]/25 bg-[#EDECE9] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#404F29] uppercase"
					>
						Simulasi Estimasi Biaya Real-Time
					</span>
					<h2 class="mt-3 text-2xl font-extrabold tracking-tight text-[#090C06] sm:text-3xl">
						Pilih Tipe Motor untuk Cek Estimasi Jasa &amp; Durasi
					</h2>
					<p class="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
						Kalkulator otomatis menyesuaikan estimasi biaya jasa dan waktu pengerjaan berdasarkan
						konstruksi mesin serta transmisi motor Anda.
					</p>
				</div>

				<!-- Bike Type Selector Buttons -->
				<div
					class="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
					role="group"
					aria-label="Pilih tipe motor"
				>
					{#each bikeCategories as bike (bike.id)}
						{@const isSelected = selectedBikeId === bike.id}
						<button
							type="button"
							onclick={() => (selectedBikeId = bike.id)}
							class="cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-lg active:scale-[0.98] {isSelected
								? '-translate-y-0.5 border-[#B91C1C] bg-[#B91C1C] text-white shadow-md ring-2 ring-[#B91C1C]/30'
								: 'border-[#C2C0B9] bg-white text-[#090C06] hover:border-[#090C06]'}"
						>
							<span
								class="block text-xs font-extrabold sm:text-sm {isSelected
									? 'text-white'
									: 'text-[#090C06]'}"
							>
								{bike.label}
							</span>
							<span
								class="mt-0.5 block text-[11px] {isSelected
									? 'text-white/90'
									: 'text-[#475569]'}"
							>
								{bike.subtitle}
							</span>
						</button>
					{/each}
				</div>
			</div>

			<!-- 4 Real-Time Calculated Estimate Cards -->
			<div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each calculatedPackages as item (item.id)}
					{@const isActiveCard = selectedPackageId === item.id}
					<div
						class="flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-lg {isActiveCard
							? '-translate-y-0.5 border-[#B91C1C] shadow-md ring-2 ring-[#B91C1C]/30'
							: 'border-[#C2C0B9] shadow-xs hover:border-[#404F29]/60'}"
					>
						<div>
							<div class="flex items-center justify-between gap-2">
								{#key selectedBikeId}
									<span class="animate-value-swap text-[11px] font-extrabold tracking-wider text-[#404F29] uppercase">
										{item.estimatedDuration}
									</span>
								{/key}
								<span
									class="rounded-md bg-[#EDECE9] px-2.5 py-0.5 text-[11px] font-bold text-[#090C06]"
								>
									{activeBike.label}
								</span>
							</div>
							<h3 class="mt-3 text-sm font-extrabold text-[#090C06]">{item.displayTitle}</h3>
							{#key selectedBikeId}
								<p class="animate-value-swap mt-2 text-2xl font-extrabold text-[#090C06] tabular-nums">
									{item.estimatedPrice}
								</p>
							{/key}
						</div>

						<button
							type="button"
							onclick={() => handlePickEstimated(item.id, item.displayTitle, item.estimatedPrice)}
							class="mt-5 w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-bold text-white transition-all duration-200 ease-out active:scale-[0.98] {isActiveCard
								? 'bg-[#B91C1C] hover:bg-[#991B1B]'
								: 'bg-[#0F172A] hover:bg-[#B91C1C]'}"
						>
							{isActiveCard ? 'Terpilih • Booking Ini' : 'Booking Estimasi Ini'}
						</button>
					</div>
				{/each}
			</div>
		</div>

		<!-- Real-Time Workshop Queue & Slot Filter -->
		<div use:reveal={{ delay: 80 }} class="mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
			<div>
				<p class="text-xs font-bold tracking-widest text-[#404F29] uppercase">
					Jadwal &amp; Antrean Pit Hari Ini
				</p>
				<h3 class="mt-2 text-2xl font-extrabold tracking-tight text-[#090C06] sm:text-3xl">
					Slot Kedatangan untuk {activeBike.label}
				</h3>
			</div>

			<div
				class="flex flex-wrap gap-2"
				role="tablist"
				aria-label="Filter kategori slot jadwal servis"
			>
				{#each scheduleCategories as category (category)}
					{@const isActive = selectedCategory === category}
					<button
						type="button"
						role="tab"
						aria-selected={isActive}
						onclick={() => (selectedCategory = category)}
						class="cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] sm:text-sm {isActive
							? 'bg-[#0F172A] text-white shadow-sm'
							: 'border border-[#C2C0B9] bg-white text-[#090C06]/85 hover:border-[#404F29] hover:text-[#404F29]'}"
					>
						{category}
					</button>
				{/each}
			</div>
		</div>

		<div use:reveal={{ delay: 120 }} class="mt-6 overflow-hidden rounded-2xl border border-[#C2C0B9] bg-white shadow-xs">
			<!-- Desktop Table -->
			<div class="hidden overflow-x-auto md:block">
				<table class="w-full border-collapse text-left">
					<thead>
						<tr class="border-b border-[#C2C0B9]/80 bg-[#EDECE9]/70">
							<th class="px-5 py-3.5 text-[11px] font-bold tracking-wider text-[#090C06]/70 uppercase">
								Jam Kedatangan
							</th>
							<th class="px-5 py-3.5 text-[11px] font-bold tracking-wider text-[#090C06]/70 uppercase">
								Slot Layanan &amp; Kategori
							</th>
							<th class="px-5 py-3.5 text-[11px] font-bold tracking-wider text-[#090C06]/70 uppercase">
								Bay &amp; Mekanik
							</th>
							<th class="px-5 py-3.5 text-[11px] font-bold tracking-wider text-[#090C06]/70 uppercase">
								Durasi
							</th>
							<th class="px-5 py-3.5 text-right text-[11px] font-bold tracking-wider text-[#090C06]/70 uppercase">
								Status &amp; Reservasi
							</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-[#EDECE9]">
						{#each filteredSlots as slot (slot.id)}
							<tr class="transition-colors hover:bg-[#EDECE9]/35">
								<td class="px-5 py-4 text-sm font-extrabold text-[#090C06] tabular-nums">
									{slot.time}
								</td>
								<td class="px-5 py-4">
									<p class="text-sm font-bold text-[#090C06]">{slot.slotName}</p>
									<span
										class="mt-1 inline-block rounded-md border border-[#C2C0B9]/80 bg-[#EDECE9]/70 px-2 py-0.5 text-[11px] font-semibold text-[#404F29]"
									>
										{slot.category}
									</span>
								</td>
								<td class="px-5 py-4">
									<p class="text-sm font-bold text-[#090C06]">{slot.bay}</p>
									<p class="text-xs text-[#475569]">Mekanik: {slot.mechanic}</p>
								</td>
								<td class="px-5 py-4 text-sm font-semibold text-[#090C06]/85">
									{slot.duration}
								</td>
								<td class="px-5 py-4 text-right">
									<div class="inline-flex items-center gap-2.5">
										<span
											class="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold {slot.status === 'tersedia'
												? 'bg-[#A8B751]/25 text-[#404F29]'
												: slot.status === 'terbatas'
													? 'bg-amber-100 text-amber-800'
													: 'bg-[#C2C0B9]/40 text-[#090C06]/65'}"
										>
											{slot.statusLabel}
										</span>
										{#if slot.status !== 'penuh'}
											<button
												type="button"
												onclick={() => handleReserveSlot(slot.time)}
												class="cursor-pointer rounded-xl bg-[#B91C1C] px-3.5 py-1.5 text-xs font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#991B1B] hover:shadow-sm active:scale-[0.98]"
											>
												Booking
											</button>
										{/if}
									</div>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<!-- Mobile Card List -->
			<div class="divide-y divide-[#EDECE9] md:hidden">
				{#each filteredSlots as slot (slot.id)}
					<div class="p-4">
						<div class="flex items-center justify-between gap-2">
							<span class="text-sm font-extrabold text-[#090C06] tabular-nums">{slot.time}</span>
							<span
								class="rounded-full px-2.5 py-0.5 text-[11px] font-bold {slot.status === 'tersedia'
									? 'bg-[#A8B751]/25 text-[#404F29]'
									: slot.status === 'terbatas'
										? 'bg-amber-100 text-amber-800'
										: 'bg-[#C2C0B9]/40 text-[#090C06]/65'}"
							>
								{slot.statusLabel}
							</span>
						</div>

						<h4 class="mt-2 text-sm font-bold text-[#090C06]">{slot.slotName}</h4>
						<p class="mt-1 text-xs text-[#475569]">
							{slot.bay} • Mekanik {slot.mechanic} • {slot.duration}
						</p>

						<div class="mt-3 flex items-center justify-between gap-2">
							<span
								class="rounded-md border border-[#C2C0B9]/80 bg-[#EDECE9]/70 px-2 py-0.5 text-[11px] font-semibold text-[#404F29]"
							>
								{slot.category}
							</span>

							{#if slot.status !== 'penuh'}
								<button
									type="button"
									onclick={() => handleReserveSlot(slot.time)}
									class="rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-bold text-white active:scale-[0.98]"
								>
									Booking Slot
								</button>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>

	{#if toastMessage}
		<div
			class="animate-ticket-reveal fixed right-4 bottom-5 z-50 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0F172A] px-4 py-3 text-xs font-bold text-white shadow-xl sm:right-6 sm:text-sm"
			role="status"
			aria-live="polite"
		>
			<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A8B751] text-[#090C06]">
				<svg viewBox="0 0 16 16" fill="currentColor" class="h-3.5 w-3.5">
					<path
						fill-rule="evenodd"
						d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z"
						clip-rule="evenodd"
					/>
				</svg>
			</span>
			<span>{toastMessage}</span>
		</div>
	{/if}
</section>
