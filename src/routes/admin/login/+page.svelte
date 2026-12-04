<script lang="ts">
	import { goto } from '$app/navigation';

	let username = $state('');
	let password = $state('');
	let errorMessage = $state('');
	let isLoading = $state(false);

	async function handleLogin(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';
		isLoading = true;

		try {
			const res = await fetch('/admin/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ username, password })
			});

			const data = await res.json();

			if (!res.ok || !data.success) {
				throw new Error(data.message || 'Gagal login');
			}

			goto('/admin/dashboard');
		} catch (error: unknown) {
			errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan saat login.';
		} finally {
			isLoading = false;
		}
	}
</script>

<svelte:head>
	<title>Login Admin • GarasiNusa MotoCare</title>
</svelte:head>

<main class="flex min-h-screen items-center justify-center bg-[#0F172A] px-4">
	<div class="w-full max-w-md rounded-3xl border border-slate-800 bg-[#1E293B] p-8 shadow-2xl">
		<div class="text-center">
			<span class="inline-block rounded-lg bg-[#B91C1C] px-3 py-1 text-xs font-bold text-white uppercase">
				Panel Pengelola
			</span>
			<h1 class="mt-3 text-2xl font-extrabold text-white">GarasiNusa Admin</h1>
			<p class="mt-1 text-sm text-slate-400">Silakan masuk untuk mengelola bengkel</p>
		</div>

		{#if errorMessage}
			<div class="mt-6 rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-400">
				{errorMessage}
			</div>
		{/if}

		<form onsubmit={handleLogin} class="mt-6 space-y-4">
			<div>
				<label for="username" class="block text-xs font-bold text-slate-300">Username</label>
				<input
					id="username"
					type="text"
					bind:value={username}
					placeholder="Masukkan username admin"
					required
					class="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#A8B751] focus:outline-none"
				/>
			</div>

			<div>
				<label for="password" class="block text-xs font-bold text-slate-300">Password</label>
				<input
					id="password"
					type="password"
					bind:value={password}
					placeholder="Masukkan password"
					required
					class="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#A8B751] focus:outline-none"
				/>
			</div>

			<button
				type="submit"
				disabled={isLoading}
				class="w-full cursor-pointer rounded-xl bg-[#B91C1C] px-4 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#991B1B] active:scale-[0.98] disabled:opacity-50"
			>
				{isLoading ? 'Memproses...' : 'Masuk ke Dashboard'}
			</button>
		</form>
	</div>
</main>