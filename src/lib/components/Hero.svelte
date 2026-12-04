<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import { heroStats } from '#lib/data/serviceData.ts';

	let activeSpec = $state<'sport' | 'matic'>('sport');
</script>

<!-- Top Full-Bleed Halftone Atmospheric Splash Banner -->
<section
	id="top"
	class="relative overflow-hidden bg-[#0A0F07] pt-20 pb-32 text-white sm:pt-28 sm:pb-44"
>
	<div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
		<div
			class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(64,79,41,0.52)_0%,_rgba(12,18,9,0.94)_68%,_#070A05_100%)]"
		></div>

		<svg
			viewBox="0 0 1440 680"
			preserveAspectRatio="xMidYMid slice"
			class="h-full w-full opacity-75"
		>
			<defs>
				<radialGradient id="pitSpotLeft" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stop-color="#A8B751" stop-opacity="0.34" />
					<stop offset="100%" stop-color="#0A0F07" stop-opacity="0" />
				</radialGradient>
				<radialGradient id="pitSpotRight" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stop-color="#B91C1C" stop-opacity="0.28" />
					<stop offset="100%" stop-color="#0A0F07" stop-opacity="0" />
				</radialGradient>
			</defs>

			<circle cx="230" cy="390" r="240" fill="url(#pitSpotLeft)" />
			<circle cx="1160" cy="180" r="260" fill="url(#pitSpotLeft)" />
			<circle cx="760" cy="240" r="220" fill="url(#pitSpotRight)" />

			<path
				d="M-80 610 C 260 520, 420 260, 740 270 C 1030 280, 1180 120, 1520 70"
				fill="none"
				stroke="#273319"
				stroke-width="170"
				stroke-linecap="round"
				opacity="0.65"
			/>
			<path
				d="M-80 610 C 260 520, 420 260, 740 270 C 1030 280, 1180 120, 1520 70"
				fill="none"
				stroke="#A8B751"
				stroke-width="4"
				stroke-dasharray="22 22"
				opacity="0.4"
			/>

			<polygon points="740,145 920,165 890,235 710,215" fill="#D6CBB8" fill-opacity="0.32" />
			<polygon points="390,485 650,475 720,585 370,605" fill="#D6CBB8" fill-opacity="0.28" />
		</svg>

		<div
			class="absolute inset-0 opacity-65"
			style="background-image: radial-gradient(rgba(5, 8, 4, 0.85) 1.5px, transparent 1.5px); background-size: 5px 5px;"
		></div>

		<div
			class="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent via-[#EDECE9]/65 to-[#EDECE9] sm:h-48"
		></div>
	</div>

	<div class="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
		<h1
			class="animate-hero-enter text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4rem]"
		>
			Rawat Motor Setiap Hari,
			<span
				class="font-pixel mt-2.5 block text-2xl leading-[1.15] font-bold tracking-tight text-[#B7CB54] sm:text-4xl lg:text-[3.15rem]"
			>
				Performa Tetap Prima.
			</span>
		</h1>

		<p
			class="animate-hero-enter animate-delay-100 mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
		>
			Booking servis berkala, cek CVT, dan diagnostik injeksi secara online — estimasi biaya jelas
			di awal, tanpa antre lama di bengkel.
		</p>

		<div class="animate-hero-enter animate-delay-200 mt-8 flex flex-wrap items-center justify-center gap-3.5">
			<a
				href="#layanan"
				class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-6 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-md transition-all duration-150 hover:bg-white/25 active:scale-[0.98]"
			>
				<svg
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					class="h-4 w-4 text-[#B7CB54]"
					aria-hidden="true"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M11.7 4.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l2.4-2.4a4.2 4.2 0 01-5.6 5.6l-5.6 5.6a1.5 1.5 0 01-2.1-2.1l5.6-5.6a4.2 4.2 0 015.6-5.6l-2.3 2.5z"
					/>
				</svg>
				Lihat Paket &amp; Harga
			</a>

			<a
				href="#reservasi"
				class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#090C06] shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#B7CB54] active:scale-[0.98]"
			>
				Booking Pit Sekarang
			</a>
		</div>
	</div>
</section>

<!-- 2-Column Interactive Stage: Headline + 3D Pop-Out Floating Motorcycle -->
<section
	id="panggung-servis"
	class="bg-blueprint-light relative overflow-x-clip border-b border-[#C2C0B9]/80 bg-[#EDECE9]"
>
	<div
		class="pointer-events-none absolute top-0 right-0 h-[520px] w-[520px] translate-x-1/4 -translate-y-1/4 rounded-full bg-[radial-gradient(circle,rgba(185,28,28,0.12)_0%,rgba(64,79,41,0.08)_45%,transparent_72%)] blur-2xl"
		aria-hidden="true"
	></div>

	<div class="relative mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8">
		<div class="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
			<!-- Left Column: Bold Automotive Copy, Dual CTAs & Stats -->
			<div use:reveal={{ delay: 0 }} class="lg:col-span-5">
				<div
					class="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#0F172A] uppercase shadow-2xs"
				>
					<span class="relative flex h-2 w-2">
						<span
							class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B91C1C] opacity-75"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-[#B91C1C]"></span>
					</span>
					Pit Reservasi Aktif • Jakarta Selatan
				</div>

				<h2
					class="mt-5 text-3xl leading-[1.12] font-extrabold tracking-tight text-[#090C06] sm:text-4xl lg:text-[2.6rem]"
				>
					Servis Motor Presisi,
					<span class="font-pixel block py-1 text-2xl font-bold text-[#B91C1C] sm:text-3xl lg:text-[2.15rem]">
						Tanpa Antre
					</span>
					<span class="block text-[#404F29]">di Pit Bengkel.</span>
				</h2>

				<p class="mt-4 text-base leading-relaxed text-[#090C06]/75">
					Booking jadwal perawatan berkala, bongkar CVT, hingga diagnostik injeksi secara online.
					Estimasi biaya dan durasi dikunci sebelum pengerjaan dimulai.
				</p>

				<div class="mt-7 flex flex-wrap items-center gap-3.5">
					<a
						href="#reservasi"
						class="inline-flex items-center gap-2 rounded-xl bg-[#B91C1C] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#991B1B] active:scale-[0.98]"
					>
						Booking Servis Sekarang
						<svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4" aria-hidden="true">
							<path
								fill-rule="evenodd"
								d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
								clip-rule="evenodd"
							/>
						</svg>
					</a>
					<a
						href="#jadwal"
						class="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/20 bg-white px-5 py-3.5 text-sm font-bold text-[#090C06] transition-all duration-150 hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-[0.98]"
					>
						Simulasi Biaya &amp; Slot
					</a>
				</div>

				<dl class="mt-9 grid grid-cols-3 gap-4 border-t border-[#C2C0B9] pt-6 sm:gap-6">
					{#each heroStats as stat (stat.label)}
						<div>
							<dt class="text-xs font-semibold text-[#090C06]/60">{stat.label}</dt>
							<dd
								class="mt-1 text-xl font-extrabold tracking-tight text-[#090C06] tabular-nums sm:text-2xl"
							>
								{stat.value}
							</dd>
						</div>
					{/each}
				</dl>
			</div>

			<!-- Right Column: Sharp Dark Carbon Stage with Bold 3D Pop-Out Motorcycle & 3 Floating Badges -->
			<div use:reveal={{ delay: 120 }} class="pt-6 lg:col-span-7 lg:pt-0 lg:pr-4">
				<div class="group relative">
					<div
						class="relative overflow-visible rounded-3xl border border-white/15 bg-[#0F172A] bg-gradient-to-br from-[#0F172A] via-[#18181B] to-[#090C06] p-5 shadow-2xl sm:p-7"
					>
						<div
							class="bg-blueprint-dark pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
							aria-hidden="true"
						>
							<div
								class="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(185,28,28,0.34)_0%,rgba(64,79,41,0.28)_48%,transparent_74%)] blur-xl transition-transform duration-500 group-hover:scale-110"
							></div>
							<div
								class="absolute -top-12 right-12 h-80 w-24 rotate-12 bg-gradient-to-b from-[#B91C1C]/20 via-[#A8B751]/10 to-transparent blur-xs"
							></div>
						</div>

						<!-- Top Bar Inside Stage: Spec Switcher & Floating Badge 1 -->
						<div class="relative z-30 flex flex-wrap items-center justify-between gap-2">
							<div
								class="inline-flex rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-md"
							>
								<button
									type="button"
									onclick={() => (activeSpec = 'sport')}
									class="cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-all duration-200 ease-out active:scale-[0.98] {activeSpec === 'sport'
										? 'bg-[#B91C1C] text-white'
										: 'text-white/75 hover:text-white'}"
								>
									Sport 150–250cc
								</button>
								<button
									type="button"
									onclick={() => (activeSpec = 'matic')}
									class="cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-all duration-200 ease-out active:scale-[0.98] {activeSpec === 'matic'
										? 'bg-[#404F29] text-white'
										: 'text-white/75 hover:text-white'}"
								>
									Matic 110–160cc
								</button>
							</div>

							<div
								class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#090C06]/75 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md"
							>
								<span class="h-2 w-2 rounded-full bg-[#A8B751]"></span>
								Estimasi 45 Menit
							</div>
						</div>

						<!-- Pop-Out Motorcycle Illustration with Continuous Float + Hover Tilt -->
						<div
							class="relative z-20 -mt-8 -mr-2 -mb-2 scale-105 drop-shadow-[0_28px_35px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.13] sm:-mt-10 sm:-mr-6 sm:scale-110"
						>
							<div class="animate-motor-float">
								{#key activeSpec}
									<div class="animate-value-swap">
										{#if activeSpec === 'sport'}
											<svg
												viewBox="0 0 740 410"
												class="mx-auto h-auto w-full max-w-[600px]"
												role="img"
												aria-label="Ilustrasi 3D motor sport injeksi modern di GarasiNusa MotoCare"
											>
												<defs>
													<linearGradient id="sportRed" x1="0%" y1="0%" x2="100%" y2="100%">
														<stop offset="0%" stop-color="#EF4444" />
														<stop offset="45%" stop-color="#B91C1C" />
														<stop offset="100%" stop-color="#7F1D1D" />
													</linearGradient>
													<linearGradient id="sportSilver" x1="0%" y1="0%" x2="100%" y2="85%">
														<stop offset="0%" stop-color="#F8FAFC" />
														<stop offset="60%" stop-color="#CBD5E1" />
														<stop offset="100%" stop-color="#64748B" />
													</linearGradient>
													<linearGradient id="carbonDark" x1="0%" y1="0%" x2="100%" y2="100%">
														<stop offset="0%" stop-color="#334155" />
														<stop offset="50%" stop-color="#18181B" />
														<stop offset="100%" stop-color="#090C06" />
													</linearGradient>
													<linearGradient id="goldFork" x1="0%" y1="0%" x2="100%" y2="0%">
														<stop offset="0%" stop-color="#F59E0B" />
														<stop offset="100%" stop-color="#B45309" />
													</linearGradient>
													<radialGradient id="wheelRubber" cx="50%" cy="50%" r="50%">
														<stop offset="60%" stop-color="#1E293B" />
														<stop offset="86%" stop-color="#090C06" />
														<stop offset="100%" stop-color="#020617" />
													</radialGradient>
												</defs>

												<g transform="translate(178, 294)">
													<circle r="80" fill="url(#wheelRubber)" />
													<circle r="57" fill="#0F172A" stroke="#475569" stroke-width="2.5" />
													<circle r="51" fill="none" stroke="#B91C1C" stroke-width="2" stroke-dasharray="20 10" opacity="0.85" />
													<g stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round">
														<line x1="0" y1="-52" x2="0" y2="52" />
														<line x1="-45" y1="-26" x2="45" y2="26" />
														<line x1="-45" y1="26" x2="45" y2="-26" />
													</g>
													<circle r="29" fill="#94A3B8" fill-opacity="0.3" stroke="#E2E8F0" stroke-width="2" />
													<circle r="13" fill="#090C06" stroke="#64748B" stroke-width="2.5" />
												</g>

												<g transform="translate(558, 294)">
													<circle r="80" fill="url(#wheelRubber)" />
													<circle r="57" fill="#0F172A" stroke="#475569" stroke-width="2.5" />
													<circle r="51" fill="none" stroke="#B91C1C" stroke-width="2" stroke-dasharray="20 10" opacity="0.85" />
													<g stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round">
														<line x1="0" y1="-52" x2="0" y2="52" />
														<line x1="-45" y1="-26" x2="45" y2="26" />
														<line x1="-45" y1="26" x2="45" y2="-26" />
													</g>
													<circle r="36" fill="#CBD5E1" fill-opacity="0.28" stroke="#F1F5F9" stroke-width="2.5" />
													<circle r="25" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="7 5" />
													<path d="M-30 -18 L-10 -32 L-3 -14 L-23 -2 Z" fill="#B91C1C" />
													<circle r="13" fill="#090C06" stroke="#64748B" stroke-width="2.5" />
												</g>

												<path d="M178 294 L328 272 L334 252 L178 278 Z" fill="#475569" stroke="#1E293B" stroke-width="2" />
												<line x1="256" y1="268" x2="286" y2="196" stroke="#A8B751" stroke-width="11" stroke-linecap="round" />
												<line x1="256" y1="268" x2="286" y2="196" stroke="#090C06" stroke-width="4" stroke-dasharray="4 5" />

												<path d="M294 210 L424 210 L446 270 L362 296 L296 278 Z" fill="url(#carbonDark)" stroke="#475569" stroke-width="2" />
												<circle cx="352" cy="256" r="22" fill="#334155" stroke="#94A3B8" stroke-width="2" />
												<circle cx="352" cy="256" r="8" fill="#A8B751" />
												<path d="M352 254 L478 248 L448 288 L350 294 Z" fill="#090C06" stroke="#334155" stroke-width="1.5" />

												<path d="M406 274 Q346 300 264 288 L128 238 L142 214 L276 266 Q342 276 398 256 Z" fill="#64748B" stroke="#CBD5E1" stroke-width="1.5" />
												<path d="M122 236 L144 210 L162 218 L142 246 Z" fill="#0F172A" stroke="#94A3B8" stroke-width="1.5" />

												<path d="M108 144 L258 134 L302 182 L240 202 L134 168 Z" fill="url(#sportSilver)" stroke="#94A3B8" stroke-width="1.5" />
												<path d="M112 148 L148 152 L140 166 L108 158 Z" fill="#EF4444" />

												<path d="M168 136 Q226 118 284 144 L350 148 Q336 176 292 178 L184 156 Z" fill="#18181B" stroke="#475569" stroke-width="1.5" />

												<path d="M322 148 Q384 96 470 116 L516 168 L452 244 L344 216 Z" fill="url(#sportRed)" />
												<path d="M356 172 L486 144 L506 174 L436 232 L360 212 Z" fill="url(#sportSilver)" />
												<path d="M372 192 L476 168 L466 184 L376 204 Z" fill="#404F29" />
												<circle cx="430" cy="140" r="10" fill="#0F172A" stroke="#A8B751" stroke-width="2" />

												<path d="M454 112 L530 124 L574 180 L496 220 L460 170 Z" fill="url(#sportRed)" />
												<path d="M456 112 L500 60 L534 122 Z" fill="#0F172A" fill-opacity="0.9" stroke="#94A3B8" stroke-width="1.5" />
												<path d="M518 144 L562 170 L548 180 L508 158 Z" fill="#FFFFFF" stroke="#A8B751" stroke-width="2" />

												<path d="M438 96 L476 102 L468 118 L430 110 Z" fill="#1E293B" />
												<path d="M464 98 L446 64 L472 58" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round" />

												<line x1="494" y1="132" x2="558" y2="294" stroke="url(#goldFork)" stroke-width="12" stroke-linecap="round" />
												<line x1="516" y1="186" x2="558" y2="294" stroke="#E2E8F0" stroke-width="7.5" stroke-linecap="round" />
												<path d="M500 228 Q560 198 614 232 L592 244 Q550 220 510 242 Z" fill="url(#sportRed)" />
											</svg>
										{:else}
											<svg
												viewBox="0 0 740 410"
												class="mx-auto h-auto w-full max-w-[600px]"
												role="img"
												aria-label="Ilustrasi 3D motor matic premium modern di GarasiNusa MotoCare"
											>
												<defs>
													<linearGradient id="maticOlive" x1="0%" y1="0%" x2="100%" y2="100%">
														<stop offset="0%" stop-color="#A8B751" />
														<stop offset="45%" stop-color="#404F29" />
														<stop offset="100%" stop-color="#1E2912" />
													</linearGradient>
													<linearGradient id="maticWhite" x1="0%" y1="0%" x2="100%" y2="85%">
														<stop offset="0%" stop-color="#FFFFFF" />
														<stop offset="100%" stop-color="#CBD5E1" />
													</linearGradient>
												</defs>

												<g transform="translate(188, 304)">
													<circle r="68" fill="#0F172A" />
													<circle r="46" fill="#1E293B" stroke="#64748B" stroke-width="2.5" />
													<circle r="40" fill="none" stroke="#A8B751" stroke-width="2" stroke-dasharray="14 8" />
													<g stroke="#CBD5E1" stroke-width="5" stroke-linecap="round">
														<line x1="0" y1="-42" x2="0" y2="42" />
														<line x1="-36" y1="-21" x2="36" y2="21" />
														<line x1="-36" y1="21" x2="36" y2="-21" />
													</g>
													<circle r="12" fill="#090C06" stroke="#94A3B8" stroke-width="2" />
												</g>

												<g transform="translate(550, 300)">
													<circle r="72" fill="#0F172A" />
													<circle r="50" fill="#1E293B" stroke="#64748B" stroke-width="2.5" />
													<circle r="44" fill="none" stroke="#A8B751" stroke-width="2" stroke-dasharray="14 8" />
													<g stroke="#CBD5E1" stroke-width="5" stroke-linecap="round">
														<line x1="0" y1="-45" x2="0" y2="45" />
														<line x1="-39" y1="-22" x2="39" y2="22" />
														<line x1="-39" y1="22" x2="39" y2="-22" />
													</g>
													<circle r="30" fill="#CBD5E1" fill-opacity="0.3" stroke="#F8FAFC" stroke-width="2" />
													<path d="M-26 -14 L-8 -28 L-2 -12 L-20 -2 Z" fill="#B91C1C" />
													<circle r="12" fill="#090C06" stroke="#94A3B8" stroke-width="2" />
												</g>

												<rect x="190" y="266" width="166" height="44" rx="22" fill="#334155" stroke="#94A3B8" stroke-width="2" />
												<circle cx="212" cy="288" r="10" fill="#A8B751" />
												<circle cx="332" cy="288" r="12" fill="#0F172A" stroke="#64748B" stroke-width="2" />
												<path d="M168 258 L286 276 L278 296 L158 274 Z" fill="#18181B" stroke="#64748B" stroke-width="1.5" />

												<path d="M294 274 L436 274 L452 252 L316 250 Z" fill="#18181B" stroke="#475569" stroke-width="2" />

												<path d="M126 176 L320 162 L352 224 L276 266 L142 228 Z" fill="url(#maticOlive)" />
												<path d="M148 164 Q226 142 328 168 L342 188 Q240 176 154 190 Z" fill="#090C06" stroke="#475569" stroke-width="1.5" />
												<path d="M128 184 L162 186 L156 202 L126 196 Z" fill="#EF4444" />

												<path d="M416 148 L508 134 L554 206 L486 266 L422 256 Z" fill="url(#maticWhite)" />
												<path d="M446 168 L528 158 L550 202 L488 240 Z" fill="url(#maticOlive)" />
												<path d="M444 128 L496 72 L522 134 Z" fill="#0F172A" fill-opacity="0.88" stroke="#94A3B8" stroke-width="1.5" />
												<path d="M512 162 L550 184 L536 194 L500 174 Z" fill="#FFFFFF" stroke="#A8B751" stroke-width="2" />

												<path d="M418 110 L466 116 L456 134 L410 128 Z" fill="#18181B" />
												<path d="M446 112 L428 76 L454 70" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round" />
												<line x1="490" y1="186" x2="550" y2="300" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round" />
												<path d="M494 236 Q552 210 604 240 L584 252 Q546 230 506 250 Z" fill="#B91C1C" />
											</svg>
										{/if}
									</div>
								{/key}
							</div>
						</div>

						<!-- Realistic Ground Shadow -->
						<div
							class="relative z-10 mx-auto -mt-2 transition-all duration-500 group-hover:scale-90 group-hover:opacity-75"
							aria-hidden="true"
						>
							<div class="animate-shadow-breathe mx-auto h-6 w-4/5 rounded-full bg-black/75 blur-md"></div>
						</div>

						<!-- Bottom Floating Badges (2 & 3) -->
						<div class="relative z-30 mt-4 flex flex-wrap items-center justify-between gap-2.5">
							<div
								class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-md"
							>
								<svg viewBox="0 0 20 20" fill="currentColor" class="h-3.5 w-3.5 text-[#A8B751]">
									<path
										fill-rule="evenodd"
										d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
										clip-rule="evenodd"
									/>
								</svg>
								Suku Cadang 100% Orisinal
							</div>

							<div
								class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#090C06] shadow-lg backdrop-blur-md"
							>
								<span class="flex h-4 w-4 items-center justify-center rounded-full bg-[#B91C1C] text-white">
									<svg viewBox="0 0 16 16" fill="currentColor" class="h-2.5 w-2.5">
										<path
											fill-rule="evenodd"
											d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z"
											clip-rule="evenodd"
										/>
									</svg>
								</span>
								Garansi Servis 14 Hari
							</div>
						</div>
					</div>

					<!-- Live Pit Strip Below Stage -->
					<div
						class="mt-3 grid grid-cols-3 gap-2.5 rounded-2xl border border-[#C2C0B9] bg-white p-3 shadow-xs sm:gap-4 sm:p-4"
					>
						<div>
							<p class="text-[10px] font-bold tracking-wider text-[#404F29] uppercase">
								Status Pit
							</p>
							<p class="mt-0.5 text-xs font-extrabold text-[#090C06] sm:text-sm">
								2 Bay Siap Masuk
							</p>
						</div>
						<div class="border-l border-[#EDECE9] pl-2.5 sm:pl-4">
							<p class="text-[10px] font-bold tracking-wider text-[#404F29] uppercase">
								Standar Cek
							</p>
							<p class="mt-0.5 text-xs font-extrabold text-[#090C06] sm:text-sm">
								24 Titik + OBD Scan
							</p>
						</div>
						<div class="border-l border-[#EDECE9] pl-2.5 sm:pl-4">
							<p class="text-[10px] font-bold tracking-wider text-[#404F29] uppercase">
								Tarif Jasa
							</p>
							<p class="mt-0.5 text-xs font-extrabold text-[#B91C1C] sm:text-sm">
								Mulai Rp 75.000
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
