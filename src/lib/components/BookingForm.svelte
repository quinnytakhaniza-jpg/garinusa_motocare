<script lang="ts">
	import { reveal } from "#lib/actions/reveal.ts";
	import {
		popularBikes,
		scheduleSlots,
		servicePackages,
		workshopInfo,
	} from "#lib/data/serviceData.ts";

	interface Props {
		// adalah untuk mengirim data dari komponen Induk
		selectedPackageId?: string;
		selectedSlotTime?: string;
		bikeModelHint?: string;
	}

	const availableTimeSlots = scheduleSlots.filter(
		(s) => s.status !== "penuh",
	);

	let {
		selectedPackageId = $bindable(
			servicePackages[0]?.id ?? "servis-ringan",
		),
		selectedSlotTime = $bindable(
			availableTimeSlots[0]?.time ?? "08.00 – 09.00 WIB",
		),
		bikeModelHint = $bindable(""),
	}: Props = $props();

	let ownerName = $state("");
	let whatsapp = $state("");
	let visitDate = $state(new Date().toISOString().slice(0, 10));
	let complaintNotes = $state("");
	let copiedCode = $state(false);

	let errors = $state<{
		ownerName?: string;
		whatsapp?: string;
		bikeModel?: string;
		visitDate?: string;
		visitTime?: string;
	}>({});

	let bookingResult = $state<{
		bookingCode: string;
		queueNumber: string;
		ownerName: string;
		whatsapp: string;
		bikeModel: string;
		packageTitle: string;
		packagePrice: string;
		packageDuration: string;
		visitDate: string;
		visitTime: string;
		mechanic: string;
		complaintNotes: string;
	} | null>(null);

	const activePackage = $derived(
		servicePackages.find((pkg) => pkg.id === selectedPackageId) ??
			servicePackages[0],
	);

	const activeSlot = $derived(
		availableTimeSlots.find((slot) => slot.time === selectedSlotTime) ??
			availableTimeSlots[0],
	);

	function generateBookingCode(): string {
		const num = Math.floor(1000 + Math.random() * 9000);
		return `GN-2026-${num}`;
	}

	function generateQueueNumber(): string {
		const prefix = activeSlot?.queuePrefix ?? "PIT-01";
		const seq = String(Math.floor(2 + Math.random() * 7)).padStart(2, "0");
		return `${prefix} • #${seq}`;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const nextErrors: typeof errors = {};
		const cleanName = ownerName.trim();
		const cleanWa = whatsapp.trim();
		const waDigits = cleanWa.replace(/\D/g, "");
		const cleanBike = bikeModelHint.trim();

		if (cleanName.length < 2) {
			nextErrors.ownerName = "Mohon isi nama pemilik minimal 2 karakter.";
		}
		if (waDigits.length < 9 || waDigits.length > 15) {
			nextErrors.whatsapp =
				"Masukkan nomor WhatsApp aktif yang valid (9–15 digit).";
		}
		if (cleanBike.length < 2) {
			nextErrors.bikeModel = "Mohon isi tipe atau merek motor Anda.";
		}
		if (!visitDate) {
			nextErrors.visitDate = "Pilih tanggal kedatangan.";
		}
		if (!selectedSlotTime) {
			nextErrors.visitTime = "Pilih jam kedatangan.";
		}

		errors = nextErrors;
		if (Object.keys(nextErrors).length > 0) {
			return;
		}

		copiedCode = false;
		bookingResult = {
			bookingCode: generateBookingCode(),
			queueNumber: generateQueueNumber(),
			ownerName: cleanName,
			whatsapp: cleanWa,
			bikeModel: cleanBike,
			packageTitle: activePackage?.title ?? "Servis Ringan & Tune-Up",
			packagePrice: activePackage?.price ?? "Rp 95.000",
			packageDuration: activePackage?.duration ?? "45 Menit",
			visitDate,
			visitTime: selectedSlotTime,
			mechanic: activeSlot?.mechanic ?? "Bagus Santoso",
			complaintNotes: complaintNotes.trim(),
		};
	}

	async function copyBookingCode() {
		if (!bookingResult) return;
		try {
			await navigator.clipboard.writeText(bookingResult.bookingCode);
			copiedCode = true;
			setTimeout(() => {
				copiedCode = false;
			}, 2500);
		} catch {
			copiedCode = true;
		}
	}

	function resetForm() {
		ownerName = "";
		whatsapp = "";
		bikeModelHint = "";
		complaintNotes = "";
		copiedCode = false;
		errors = {};
		bookingResult = null;
	}
</script>

<section id="reservasi" class="bg-[#EDECE9] py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div
			use:reveal={{ delay: 0 }}
			class="rounded-3xl border border-[#C2C0B9] bg-white p-6 shadow-md sm:p-10"
		>
			<div class="grid gap-10 lg:grid-cols-12 lg:items-start">
				<!-- Left Column: Info & Live Estimate Card -->
				<div class="lg:col-span-5">
					<p
						class="text-xs font-bold tracking-widest text-[#404F29] uppercase"
					>
						Reservasi Pit Digital
					</p>
					<h2
						class="mt-2 text-2xl font-extrabold tracking-tight text-[#090C06] sm:text-3xl"
					>
						Dapatkan E-Ticket &amp; Nomor Antrean Pit
					</h2>
					<p
						class="mt-4 text-sm leading-relaxed text-[#090C06]/75 sm:text-base"
					>
						Isi detail motor dan jadwal kedatangan Anda. Sistem
						langsung menerbitkan kode booking resmi agar motor Anda
						langsung masuk pit begitu tiba.
					</p>

					{#if activePackage}
						<div
							class="bg-blueprint-dark mt-6 rounded-2xl border border-[#18181B] bg-[#0F172A] p-5 text-white shadow-sm"
						>
							<div
								class="flex items-center justify-between gap-2"
							>
								<span
									class="text-[11px] font-bold tracking-wider text-[#A8B751] uppercase"
								>
									Paket Dipilih
								</span>
								<span
									class="rounded-full bg-[#B91C1C] px-2.5 py-0.5 text-[11px] font-bold text-white"
								>
									{activePackage.duration}
								</span>
							</div>
							<p class="mt-2 text-base font-extrabold text-white">
								{activePackage.title}
							</p>
							<p
								class="mt-1 text-2xl font-extrabold text-[#A8B751] tabular-nums"
							>
								{activePackage.price}
							</p>
							<div
								class="mt-3 border-t border-white/10 pt-3 text-xs text-slate-300"
							>
								Slot terpilih: <strong class="text-white">
									{selectedSlotTime}
								</strong>
							</div>
						</div>
					{/if}

					<ul class="mt-6 space-y-3 border-t border-[#EDECE9] pt-5">
						<li
							class="flex items-center gap-3 text-sm font-medium text-[#090C06]"
						>
							<span
								class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A8B751]/30 text-[#404F29]"
							>
								<svg
									viewBox="0 0 16 16"
									fill="currentColor"
									class="h-3.5 w-3.5"
								>
									<path
										fill-rule="evenodd"
										d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z"
										clip-rule="evenodd"
									/>
								</svg>
							</span>
							Gratis cek tekanan ban &amp; tegangan aki saat kedatangan
						</li>
						<li
							class="flex items-center gap-3 text-sm font-medium text-[#090C06]"
						>
							<span
								class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A8B751]/30 text-[#404F29]"
							>
								<svg
									viewBox="0 0 16 16"
									fill="currentColor"
									class="h-3.5 w-3.5"
								>
									<path
										fill-rule="evenodd"
										d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z"
										clip-rule="evenodd"
									/>
								</svg>
							</span>
							Garansi servis 14 hari / 500 km pasca pengerjaan
						</li>
					</ul>
				</div>

				<!-- Right Column: Form or Digital E-Ticket -->
				<div class="lg:col-span-7">
					{#if bookingResult}
						<div
							class="animate-ticket-reveal overflow-hidden rounded-2xl border border-[#0F172A]/20 bg-white shadow-lg"
							role="status"
							aria-live="polite"
						>
							<div
								class="bg-blueprint-dark flex flex-wrap items-center justify-between gap-4 bg-[#0F172A] px-6 py-5 text-white"
							>
								<div>
									<p
										class="text-[11px] font-bold tracking-widest text-[#A8B751] uppercase"
									>
										E-Ticket Reservasi Servis • GarasiNusa
										MotoCare
									</p>
									<h3
										class="mt-1 text-lg font-extrabold text-white"
									>
										Booking Terkonfirmasi — {bookingResult.ownerName}
									</h3>
								</div>
								<span
									class="rounded-full bg-[#A8B751] px-3 py-1 text-xs font-extrabold text-[#090C06] uppercase"
								>
									Siap Masuk Pit
								</span>
							</div>

							<div
								class="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#C2C0B9] bg-[#EDECE9]/60 px-6 py-4"
							>
								<div>
									<span
										class="block text-[10px] font-bold tracking-wider text-[#090C06]/60 uppercase"
									>
										Kode Booking Digital
									</span>
									<span
										class="font-pixel text-xl font-bold tracking-wider text-[#B91C1C] tabular-nums sm:text-2xl"
									>
										{bookingResult.bookingCode}
									</span>
								</div>

								<div>
									<span
										class="block text-[10px] font-bold tracking-wider text-[#090C06]/60 uppercase"
									>
										Nomor Antrean Pit
									</span>
									<span
										class="text-lg font-extrabold text-[#090C06] tabular-nums"
									>
										{bookingResult.queueNumber}
									</span>
								</div>

								<button
									type="button"
									onclick={copyBookingCode}
									class="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#0F172A]/20 bg-white px-4 py-2 text-xs font-bold text-[#090C06] shadow-2xs transition-all duration-150 hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-[0.98]"
								>
									<svg
										viewBox="0 0 20 20"
										fill="currentColor"
										class="h-4 w-4"
										aria-hidden="true"
									>
										<path
											d="M7 3.5A1.5 1.5 0 018.5 2h3.879a1.5 1.5 0 011.06.44l3.122 3.12A1.5 1.5 0 0117 6.622V12.5a1.5 1.5 0 01-1.5 1.5h-1v-3.379a3 3 0 00-.879-2.121L10.5 5.379A3 3 0 008.379 4.5H7v-1z"
										/>
										<path
											d="M4.5 6A1.5 1.5 0 003 7.5v9A1.5 1.5 0 004.5 18h7a1.5 1.5 0 001.5-1.5v-5.879a1.5 1.5 0 00-.44-1.06L9.44 6.439A1.5 1.5 0 008.378 6H4.5z"
										/>
									</svg>
									{copiedCode
										? "Kode Tersalin!"
										: "Salin Kode Booking"}
								</button>
							</div>

							<div class="p-6">
								<dl class="grid gap-4 text-sm sm:grid-cols-2">
									<div>
										<dt
											class="text-xs font-semibold text-[#090C06]/60"
										>
											Tipe / Merek Motor
										</dt>
										<dd
											class="mt-0.5 font-extrabold text-[#090C06]"
										>
											{bookingResult.bikeModel}
										</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold text-[#090C06]/60"
										>
											No. WhatsApp
										</dt>
										<dd
											class="mt-0.5 font-bold text-[#090C06]"
										>
											{bookingResult.whatsapp}
										</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold text-[#090C06]/60"
										>
											Paket Servis
										</dt>
										<dd
											class="mt-0.5 font-bold text-[#404F29]"
										>
											{bookingResult.packageTitle} • {bookingResult.packagePrice}
										</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold text-[#090C06]/60"
										>
											Jadwal Kedatangan
										</dt>
										<dd
											class="mt-0.5 font-bold text-[#090C06]"
										>
											{bookingResult.visitDate} ({bookingResult.visitTime})
										</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold text-[#090C06]/60"
										>
											Mekanik Penanggung Jawab
										</dt>
										<dd
											class="mt-0.5 font-bold text-[#090C06]"
										>
											{bookingResult.mechanic}
										</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold text-[#090C06]/60"
										>
											Estimasi Selesai
										</dt>
										<dd
											class="mt-0.5 font-bold text-[#090C06]"
										>
											{bookingResult.packageDuration}
										</dd>
									</div>
									{#if bookingResult.complaintNotes}
										<div
											class="rounded-xl bg-[#EDECE9]/60 p-3 sm:col-span-2"
										>
											<dt
												class="text-xs font-semibold text-[#090C06]/60"
											>
												Catatan Keluhan
											</dt>
											<dd
												class="mt-0.5 text-sm text-[#090C06]/85"
											>
												{bookingResult.complaintNotes}
											</dd>
										</div>
									{/if}
								</dl>

								<div
									class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDECE9] pt-4"
								>
									<p class="text-xs text-[#090C06]/65">
										Tunjukkan E-Ticket ini ke petugas
										penerima pit 10 menit sebelum jadwal.
									</p>
									<button
										type="button"
										onclick={resetForm}
										class="cursor-pointer rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-[#B91C1C] active:scale-[0.98]"
									>
										Buat Reservasi Baru
									</button>
								</div>
							</div>
						</div>
					{:else}
						<form
							onsubmit={handleSubmit}
							novalidate
							class="grid gap-4 sm:grid-cols-2"
						>
							<div>
								<label
									for="booking-name"
									class="block text-xs font-bold text-[#090C06]"
								>
									Nama Pemilik
								</label>
								<input
									id="booking-name"
									type="text"
									bind:value={ownerName}
									placeholder="Contoh: Hendra Kusuma"
									class="mt-1.5 w-full rounded-xl border bg-[#EDECE9]/40 px-4 py-3 text-sm text-[#090C06] placeholder:text-[#090C06]/45 focus:bg-white focus:outline-none {errors.ownerName
										? 'border-[#B91C1C]'
										: 'border-[#C2C0B9] focus:border-[#404F29]'}"
								/>
								{#if errors.ownerName}
									<p
										class="mt-1 text-xs font-medium text-[#B91C1C]"
									>
										{errors.ownerName}
									</p>
								{/if}
							</div>

							<div>
								<label
									for="booking-wa"
									class="block text-xs font-bold text-[#090C06]"
								>
									No. WhatsApp
								</label>
								<input
									id="booking-wa"
									type="tel"
									bind:value={whatsapp}
									placeholder="0812-3456-7890"
									class="mt-1.5 w-full rounded-xl border bg-[#EDECE9]/40 px-4 py-3 text-sm text-[#090C06] placeholder:text-[#090C06]/45 focus:bg-white focus:outline-none {errors.whatsapp
										? 'border-[#B91C1C]'
										: 'border-[#C2C0B9] focus:border-[#404F29]'}"
								/>
								{#if errors.whatsapp}
									<p
										class="mt-1 text-xs font-medium text-[#B91C1C]"
									>
										{errors.whatsapp}
									</p>
								{/if}
							</div>

							<div class="sm:col-span-2">
								<label
									for="booking-bike"
									class="block text-xs font-bold text-[#090C06]"
								>
									Tipe / Merek Motor
								</label>
								<input
									id="booking-bike"
									type="text"
									bind:value={bikeModelHint}
									placeholder="Contoh: Honda Vario 160 / Yamaha NMAX / CBR150R / Beat"
									class="mt-1.5 w-full rounded-xl border bg-[#EDECE9]/40 px-4 py-3 text-sm text-[#090C06] placeholder:text-[#090C06]/45 focus:bg-white focus:outline-none {errors.bikeModel
										? 'border-[#B91C1C]'
										: 'border-[#C2C0B9] focus:border-[#404F29]'}"
								/>
								{#if errors.bikeModel}
									<p
										class="mt-1 text-xs font-medium text-[#B91C1C]"
									>
										{errors.bikeModel}
									</p>
								{/if}

								<div class="mt-2 flex flex-wrap gap-1.5">
									{#each popularBikes as bike (bike)}
										<button
											type="button"
											onclick={() =>
												(bikeModelHint = bike)}
											class="cursor-pointer rounded-lg border border-[#C2C0B9]/80 bg-[#EDECE9]/65 px-2.5 py-1 text-[11px] font-semibold text-[#090C06]/80 transition-all duration-150 hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-[0.98]"
										>
											{bike}
										</button>
									{/each}
								</div>
							</div>

							<div class="sm:col-span-2">
								<label
									for="booking-package"
									class="block text-xs font-bold text-[#090C06]"
								>
									Pilihan Paket Servis
								</label>
								<select
									id="booking-package"
									bind:value={selectedPackageId}
									class="mt-1.5 w-full rounded-xl border border-[#C2C0B9] bg-[#EDECE9]/40 px-4 py-3 text-sm font-semibold text-[#090C06] focus:border-[#404F29] focus:bg-white focus:outline-none"
								>
									{#each servicePackages as pkg (pkg.id)}
										<option value={pkg.id}>
											{pkg.title} — {pkg.price} ({pkg.duration})
										</option>
									{/each}
								</select>
							</div>

							<div>
								<label
									for="booking-date"
									class="block text-xs font-bold text-[#090C06]"
								>
									Tanggal Kedatangan
								</label>
								<input
									id="booking-date"
									type="date"
									bind:value={visitDate}
									class="mt-1.5 w-full rounded-xl border bg-[#EDECE9]/40 px-4 py-3 text-sm font-medium text-[#090C06] focus:bg-white focus:outline-none {errors.visitDate
										? 'border-[#B91C1C]'
										: 'border-[#C2C0B9] focus:border-[#404F29]'}"
								/>
								{#if errors.visitDate}
									<p
										class="mt-1 text-xs font-medium text-[#B91C1C]"
									>
										{errors.visitDate}
									</p>
								{/if}
							</div>

							<div>
								<label
									for="booking-time"
									class="block text-xs font-bold text-[#090C06]"
								>
									Jam Kedatangan
								</label>
								<select
									id="booking-time"
									bind:value={selectedSlotTime}
									class="mt-1.5 w-full rounded-xl border bg-[#EDECE9]/40 px-4 py-3 text-sm font-medium text-[#090C06] focus:bg-white focus:outline-none {errors.visitTime
										? 'border-[#B91C1C]'
										: 'border-[#C2C0B9] focus:border-[#404F29]'}"
								>
									{#each availableTimeSlots as slot (slot.id)}
										<option value={slot.time}>
											{slot.time} ({slot.statusLabel})
										</option>
									{/each}
								</select>
								{#if errors.visitTime}
									<p
										class="mt-1 text-xs font-medium text-[#B91C1C]"
									>
										{errors.visitTime}
									</p>
								{/if}
							</div>

							<div class="sm:col-span-2">
								<label
									for="booking-notes"
									class="block text-xs font-bold text-[#090C06]"
								>
									Catatan Keluhan <span
										class="font-normal text-[#090C06]/55"
									>
										(Opsional)
									</span>
								</label>
								<textarea
									id="booking-notes"
									rows="3"
									bind:value={complaintNotes}
									placeholder="Contoh: Tarikan awal bergetar di CVT atau rem depan bunyi saat ditekan..."
									class="mt-1.5 w-full rounded-xl border border-[#C2C0B9] bg-[#EDECE9]/40 px-4 py-3 text-sm text-[#090C06] placeholder:text-[#090C06]/45 focus:border-[#404F29] focus:bg-white focus:outline-none"
								></textarea>
							</div>

							<div class="pt-2 sm:col-span-2">
								<button
									type="submit"
									class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#991B1B] active:scale-[0.98] sm:w-auto"
								>
									Terbitkan E-Ticket Booking
									<svg
										viewBox="0 0 20 20"
										fill="currentColor"
										class="h-4 w-4"
										aria-hidden="true"
									>
										<path
											fill-rule="evenodd"
											d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
											clip-rule="evenodd"
										/>
									</svg>
								</button>
							</div>
						</form>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>

<footer class="bg-blueprint-dark bg-[#0F172A] text-slate-200">
	<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
		<div class="grid gap-8 md:grid-cols-12">
			<div class="md:col-span-5">
				<div class="flex items-center gap-2.5">
					<span
						class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B91C1C] text-white"
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							class="h-4 w-4"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
							/>
						</svg>
					</span>
					<h3 class="text-lg font-extrabold text-white">
						GarasiNusa <span class="font-pixel text-[#B7CB54]">
							MotoCare
						</span>
					</h3>
				</div>
				<p class="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
					{workshopInfo.tagline}
				</p>
			</div>

			<div class="md:col-span-3">
				<p
					class="text-xs font-bold tracking-widest text-[#A8B751] uppercase"
				>
					Lokasi Bengkel
				</p>
				<p class="mt-3 text-sm leading-relaxed text-slate-300">
					{workshopInfo.address}
				</p>
			</div>

			<div class="md:col-span-2">
				<p
					class="text-xs font-bold tracking-widest text-[#A8B751] uppercase"
				>
					Jam Operasional
				</p>
				<ul class="mt-3 space-y-1.5 text-sm text-slate-300">
					{#each workshopInfo.hours as hour (hour)}
						<li>{hour}</li>
					{/each}
				</ul>
			</div>

			<div class="md:col-span-2">
				<p
					class="text-xs font-bold tracking-widest text-[#A8B751] uppercase"
				>
					Kontak Resmi
				</p>
				<ul class="mt-3 space-y-1.5 text-sm text-slate-300">
					<li>
						<a
							href="mailto:{workshopInfo.email}"
							class="transition-colors hover:text-white"
						>
							{workshopInfo.email}
						</a>
					</li>
					<li>
						<a
							href="tel:+6281194208812"
							class="transition-colors hover:text-white"
						>
							{workshopInfo.whatsapp}
						</a>
					</li>
				</ul>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center"
		>
			<p>
				&copy; 2026 {workshopInfo.brand}. Seluruh hak cipta dilindungi.
			</p>
			<p class="font-bold tracking-wider text-slate-300 uppercase">
				Suku Cadang Orisinal • Garansi Servis 14 Hari
			</p>
		</div>
	</div>
</footer>
