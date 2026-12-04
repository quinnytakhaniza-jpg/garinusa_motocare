<script lang="ts">
	import { goto } from '$app/navigation';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function handleLogout() {
		document.cookie = 'admin_session=; Max-Age=0; path=/;';
		goto('/admin/login');
	}
</script>

<svelte:head>
	<title>Kelola Jadwal Servis • Admin GarasiNusa</title>
</svelte:head>

<main class="min-h-screen bg-[#0F172A] p-6 lg:p-10 text-white">
	<div class="mx-auto max-w-6xl">
		<!-- Header Dashboard -->
		<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6">
			<div>
				<div class="flex items-center gap-3">
					<a href="/admin/dashboard" class="text-xs font-bold text-slate-400 hover:text-white">&larr; Kembali ke Dashboard</a>
				</div>
				<h1 class="mt-2 text-2xl font-extrabold">Kelola Jadwal Servis</h1>
				<p class="text-sm text-slate-400">Pantau dan kelola antrean servis motor pelanggan.</p>
			</div>
			<button
				onclick={handleLogout}
				class="cursor-pointer self-start sm:self-auto rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 transition-all"
			>
				Keluar
			</button>
		</div>

		<!-- Tabel Daftar Jadwal -->
		<div class="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#1E293B] shadow-xl">
			<div class="overflow-x-auto">
				<table class="w-full text-left border-collapse">
					<thead>
						<tr class="border-b border-slate-800 bg-slate-900/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
							<th class="p-4">Pelanggan & Motor</th>
							<th class="p-4">Keluhan</th>
							<th class="p-4">Waktu Servis</th>
							<th class="p-4">Status</th>
							<th class="p-4 text-center">Aksi</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-slate-800 text-sm">
						{#if data.daftarBooking && data.daftarBooking.length > 0}
							{#each data.daftarBooking as item}
								<tr class="hover:bg-slate-800/40 transition-colors">
									<td class="p-4">
										<div class="font-bold text-white">{item.ownerName}</div>
										<div class="text-xs text-slate-400">{item.bikeModel}</div>
									</td>
									<td class="p-4 text-slate-300 max-w-xs truncate">{item.complaintNotes || item.packageTitle}</td>
									<td class="p-4">
										<div class="font-medium text-white">{item.visitDate}</div>
										<div class="text-xs text-slate-400">Pukul {item.visitTime} WIB</div>
									</td>
									<td class="p-4">
										<span class={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
											item.status === 'Selesai' 
												? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
												: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
										}`}>
											{item.status}
										</span>
									</td>
									<td class="p-4 text-center">
										<div class="flex items-center justify-center gap-2">
											<!-- Tombol Aksi Selesai -->
											<form method="POST" action="?/updateStatus" use:enhance>
												<input type="hidden" name="id" value={item.id} />
												<input type="hidden" name="status" value="Selesai" />
												<button type="submit" class="rounded-lg bg-emerald-600/20 px-3 py-1.5 text-xs font-bold text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">
													Selesai
												</button>
											</form>

											<!-- Tombol Aksi Hapus -->
											<form method="POST" action="?/deleteBooking" use:enhance>
												<input type="hidden" name="id" value={item.id} />
												<button type="submit" class="rounded-lg bg-red-600/20 px-3 py-1.5 text-xs font-bold text-red-400 hover:bg-red-600 hover:text-white transition-all cursor-pointer">
													Hapus
												</button>
											</form>
										</div>
									</td>
								</tr>
							{/each}
						{:else}
							<tr>
								<td colspan="5" class="p-8 text-center text-slate-400">Belum ada data jadwal servis yang terdaftar.</td>
							</tr>
						{/if}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</main>