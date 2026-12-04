<script lang="ts">
	import BookingForm from "#lib/components/BookingForm.svelte";
	import Hero from "#lib/components/Hero.svelte";
	import Mechanics from "#lib/components/Mechanics.svelte";
	import Navbar from "#lib/components/Navbar.svelte";
	import Schedule from "#lib/components/Schedule.svelte";
	import Services from "#lib/components/Services.svelte";
	import { scheduleSlots, servicePackages } from "#lib/data/serviceData.ts";

	let selectedPackageId = $state(servicePackages[0]?.id ?? "servis-ringan");
	let selectedSlotTime = $state(
		//state adalah penyimpan data yang sifatnya reaktif
		scheduleSlots.find((s) => s.status !== "penuh")?.time ??
			"09.00 – 07.00 WIB",
	);
	let bikeModelHint = $state("");
</script>

<svelte:head>
	<title>GarasiNusa MotoCare — Servis Motor Terjadwal</title>
	<meta
		name="description"
		content="Booking servis motor online: ganti ban motor & cek 24 titik dalam 45 menit, harga jelas sebelum dibongkar."
	/>
</svelte:head>

<div class="min-h-screen bg-[#EDECE9] text-[#090C06]">
	<Navbar />
	<main>
		<Hero />
		<Services
			{selectedPackageId}
			onSelectService={(pkgId) => (selectedPackageId = pkgId)}
		/>
		<Schedule
			{selectedPackageId}
			onSelectSlot={(time, sampleBike) => {
				selectedSlotTime = time;
				if (sampleBike && !bikeModelHint.trim()) {
					bikeModelHint = sampleBike;
				}
			}}
			onSelectCalculatedPackage={(pkgId, sampleBike) => {
				selectedPackageId = pkgId;
				if (sampleBike && !bikeModelHint.trim()) {
					bikeModelHint = sampleBike;
				}
			}}
		/>
		<Mechanics />
		<BookingForm
			bind:selectedPackageId
			bind:selectedSlotTime
			bind:bikeModelHint
		/>
	</main>
</div>
