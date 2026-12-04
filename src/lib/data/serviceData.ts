export type ScheduleCategory =
	| 'Semua'
	| 'Servis Rutin'
	| 'Perbaikan & CVT'
	| 'Express 30 Menit';

export type BikeCategoryId = 'matic' | 'bebek' | 'sport';

export interface NavItem {
	label: string;
	href: string;
}

export interface HeroStat {
	value: string;
	label: string;
}

export interface BikeCategoryOption {
	id: BikeCategoryId;
	label: string;
	subtitle: string;
	sampleModel: string;
	surcharge: number;
	extraMinutes: number;
	cvLabel: string;
}

export interface ServicePackage {
	id: string;
	index: string;
	category: Exclude<ScheduleCategory, 'Semua'>;
	badge: string;
	isPopular?: boolean;
	icon: 'tuneup' | 'oil' | 'cvt' | 'efi';
	title: string;
	subtitle: string;
	price: string;
	priceNumeric: number;
	duration: string;
	durationMinutes: number;
	checks: string[];
	recommendedFor: string;
}

export interface ScheduleSlot {
	id: string;
	time: string;
	slotName: string;
	category: Exclude<ScheduleCategory, 'Semua'>;
	bay: string;
	mechanic: string;
	duration: string;
	availableBays: number;
	status: 'tersedia' | 'terbatas' | 'penuh';
	statusLabel: string;
	queuePrefix: string;
}

export interface AdvantageItem {
	id: string;
	tag: string;
	title: string;
	description: string;
	icon: 'parts' | 'transparent' | 'warranty';
}

export interface InspectionGroup {
	index: string;
	zone: string;
	pointsCount: number;
	items: string[];
}

export interface BeforeAfterComparison {
	metric: string;
	before: string;
	after: string;
	gain: string;
}

export interface MechanicProfile {
	id: string;
	name: string;
	role: string;
	certification: string;
	specialization: string;
	experience: string;
	initials: string;
	completedCount: string;
}

export interface TestimonialItem {
	id: string;
	customer: string;
	bike: string;
	packageUsed: string;
	rating: string;
	quote: string;
}

export interface WorkshopInfo {
	brand: string;
	tagline: string;
	address: string;
	hours: string[];
	whatsapp: string;
	email: string;
}

export const navItems: NavItem[] = [
	{ label: 'Layanan', href: '#layanan' },
	{ label: 'Estimasi & Jadwal', href: '#jadwal' },
	{ label: 'Standar & Mekanik', href: '#keunggulan' },
	{ label: 'Reservasi', href: '#reservasi' }
];

export const heroStats: HeroStat[] = [
	{ value: '15.000+', label: 'Motor Terlayani' },
	{ value: '4.9 / 5', label: 'Rating Pelanggan' },
	{ value: '14 Hari', label: 'Garansi Servis' }
];

export const bikeCategories: BikeCategoryOption[] = [
	{
		id: 'matic',
		label: 'Matic 110–160cc',
		subtitle: 'Vario, NMAX, Beat, Aerox, PCX',
		sampleModel: 'Honda Vario 160',
		surcharge: 0,
		extraMinutes: 0,
		cvLabel: 'Servis CVT & Roller'
	},
	{
		id: 'bebek',
		label: 'Bebek / Cub',
		subtitle: 'Supra X, Revo, MX King, Jupiter',
		sampleModel: 'Yamaha MX King 150',
		surcharge: -10000,
		extraMinutes: -5,
		cvLabel: 'Setel Rantai & Gir'
	},
	{
		id: 'sport',
		label: 'Sport 150–250cc',
		subtitle: 'CBR150R, R15, Ninja, GSX-R150',
		sampleModel: 'Honda CBR150R',
		surcharge: 35000,
		extraMinutes: 15,
		cvLabel: 'Setel Rantai & Kopling'
	}
];

export const popularBikes: string[] = [
	'Honda Vario 160',
	'Yamaha NMAX 155',
	'Honda Beat FI',
	'Honda CBR150R',
	'Yamaha Aerox 155'
];

export const servicePackages: ServicePackage[] = [
	{
		id: 'servis-ringan',
		index: '01',
		category: 'Servis Rutin',
		badge: 'Paling Populer',
		isPopular: true,
		icon: 'tuneup',
		title: 'Servis Ringan & Tune-Up',
		subtitle: 'Perawatan berkala agar tarikan mesin tetap halus & irit BBM',
		price: 'Rp 95.000',
		priceNumeric: 95000,
		duration: '45 Menit',
		durationMinutes: 45,
		recommendedFor: 'Matic, Bebek & Sport',
		checks: [
			'Pembersihan throttle body / karburator & busi',
			'Pembersihan filter udara & penyetelan klep',
			'Pengecekan tekanan ban, rantai, serta kampas rem',
			'Reset indikator servis & uji jalan oleh kepala bay'
		]
	},
	{
		id: 'ganti-oli-filter',
		index: '02',
		category: 'Express 30 Menit',
		badge: 'Express 25 Menit',
		icon: 'oil',
		title: 'Ganti Oli & Filter',
		subtitle: 'Pelumasan presisi dengan oli standar API SN/JASO MB & MA2',
		price: 'Rp 75.000',
		priceNumeric: 75000,
		duration: '25 Menit',
		durationMinutes: 25,
		recommendedFor: 'Semua Tipe Motor',
		checks: [
			'Pengurasan oli mesin bersih & ganti seal baut tap',
			'Pembersihan/penggantian saringan oli & filter kasa',
			'Tambahan oli gardan (khusus motor matic)',
			'Pengecekan kebocoran gasket & level cairan pendingin'
		]
	},
	{
		id: 'servis-cvt-rem',
		index: '03',
		category: 'Perbaikan & CVT',
		badge: 'Anti Gredek',
		icon: 'cvt',
		title: 'Servis CVT / Rantai & Rem',
		subtitle: 'Hilangkan getaran akselerasi & pastikan pengereman pakem',
		price: 'Rp 115.000',
		priceNumeric: 115000,
		duration: '50 Menit',
		durationMinutes: 50,
		recommendedFor: 'Matic & Motor Harian',
		checks: [
			'Bongkar bersihkan pulley, roller, v-belt, & kampas ganda',
			'Pelumasan grease CVT tahan panas atau penyetelan gear rantai',
			'Pembersihan kaliper cakram & pengecekan minyak rem',
			'Uji akselerasi awal bebas getar & bunyi kasar'
		]
	},
	{
		id: 'inspeksi-kelistrikan',
		index: '04',
		category: 'Perbaikan & CVT',
		badge: 'Diagnostik ECU',
		icon: 'efi',
		title: 'Inspeksi Kelistrikan & Injeksi',
		subtitle: 'Pemindaian sensor EFI, pengisian aki, dan sistem pengapian',
		price: 'Rp 135.000',
		priceNumeric: 135000,
		duration: '60 Menit',
		durationMinutes: 60,
		recommendedFor: 'Motor Injeksi Modern',
		checks: [
			'Scan diagnostik ECU/FIDT & pembacaan kode error sensor',
			'Tes tegangan aki, kiprok/regulator, & spul pengisian',
			'Pembersihan injektor & cek tekanan pompa bahan bakar',
			'Pemeriksaan kelistrikan lampu utama, sein, & starter'
		]
	}
];

export const scheduleCategories: ScheduleCategory[] = [
	'Semua',
	'Servis Rutin',
	'Perbaikan & CVT',
	'Express 30 Menit'
];

export const scheduleSlots: ScheduleSlot[] = [
	{
		id: 'slot-0800',
		time: '08.00 – 09.00 WIB',
		slotName: 'Sesi Pagi • Tune-Up & Cek Berkala',
		category: 'Servis Rutin',
		bay: 'Bay 01 & 02',
		mechanic: 'Bagus Santoso',
		duration: '45 Menit',
		availableBays: 2,
		status: 'tersedia',
		statusLabel: 'Tersedia (2 Bay)',
		queuePrefix: 'PIT-01'
	},
	{
		id: 'slot-0930',
		time: '09.30 – 10.15 WIB',
		slotName: 'Pit Express Oli & Filter Cepat',
		category: 'Express 30 Menit',
		bay: 'Express Lane',
		mechanic: 'Deni Kurniawan',
		duration: '25 Menit',
		availableBays: 3,
		status: 'tersedia',
		statusLabel: 'Tersedia (3 Bay)',
		queuePrefix: 'EXP-02'
	},
	{
		id: 'slot-1030',
		time: '10.30 – 11.45 WIB',
		slotName: 'Bongkar CVT, Kampas Ganda & Rem',
		category: 'Perbaikan & CVT',
		bay: 'Bay 03',
		mechanic: 'Rizky Pratama',
		duration: '50 Menit',
		availableBays: 1,
		status: 'terbatas',
		statusLabel: 'Sisa 1 Slot',
		queuePrefix: 'PIT-03'
	},
	{
		id: 'slot-1300',
		time: '13.00 – 14.00 WIB',
		slotName: 'Scan Injeksi & Kelistrikan EFI',
		category: 'Perbaikan & CVT',
		bay: 'Diagnostic Bay',
		mechanic: 'Bagus Santoso',
		duration: '60 Menit',
		availableBays: 2,
		status: 'tersedia',
		statusLabel: 'Tersedia (2 Bay)',
		queuePrefix: 'DIAG-01'
	},
	{
		id: 'slot-1430',
		time: '14.30 – 15.15 WIB',
		slotName: 'Servis Rutin Sore & Cek Rantai',
		category: 'Servis Rutin',
		bay: 'Bay 01',
		mechanic: 'Deni Kurniawan',
		duration: '45 Menit',
		availableBays: 1,
		status: 'terbatas',
		statusLabel: 'Sisa 1 Slot',
		queuePrefix: 'PIT-01'
	},
	{
		id: 'slot-1600',
		time: '16.00 – 16.45 WIB',
		slotName: 'Pit Express Pulang Kerja (Oli & Rem)',
		category: 'Express 30 Menit',
		bay: 'Express Lane',
		mechanic: 'Rizky Pratama',
		duration: '30 Menit',
		availableBays: 0,
		status: 'penuh',
		statusLabel: 'Slot Penuh',
		queuePrefix: 'EXP-01'
	}
];

export const advantages: AdvantageItem[] = [
	{
		id: 'ori-parts',
		tag: '100% ORISINAL',
		title: 'Suku Cadang Resmi & Terjamin',
		description:
			'Setiap komponen pengganti—mulai dari v-belt, kampas rem, hingga oli resmi—memiliki barcode keaslian pabrikan dan kemasan tersegel.',
		icon: 'parts'
	},
	{
		id: 'transparan',
		tag: 'TANPA BIAYA TERSEMBUNYI',
		title: 'Transparansi Estimasi Biaya',
		description:
			'Pelanggan menerima rincian estimasi harga dan durasi pengerjaan di awal. Penggantian spare part tambahan hanya dilakukan setelah persetujuan Anda.',
		icon: 'transparent'
	},
	{
		id: 'garansi',
		tag: 'PROTEKSI 14 HARI',
		title: 'Garansi Servis Resmi',
		description:
			'Jika keluhan yang sama muncul dalam 14 hari atau 500 km pasca-servis, tim mekanik kami menangani penyetelan ulang tanpa biaya jasa.',
		icon: 'warranty'
	}
];

export const inspectionGroups: InspectionGroup[] = [
	{
		index: '01',
		zone: 'Mesin & Sistem Injeksi',
		pointsCount: 7,
		items: ['Throttle body & ISC', 'Busi & koil pengapian', 'Filter udara & klep', 'Scan sensor ECU']
	},
	{
		index: '02',
		zone: 'CVT, Rantai & Transmisi',
		pointsCount: 6,
		items: ['V-belt & roller pulley', 'Kampas ganda & rumah CVT', 'Ketegangan rantai & gir', 'Oli gardan']
	},
	{
		index: '03',
		zone: 'Pengereman & Kaki-Kaki',
		pointsCount: 6,
		items: ['Kampas rem depan-belakang', 'Minyak & kaliper cakram', 'Shockbreaker & komstir', 'Tekanan & alur ban']
	},
	{
		index: '04',
		zone: 'Kelistrikan & Pelumasan',
		pointsCount: 5,
		items: ['Tegangan aki & kiprok', 'Lampu utama, rem & sein', 'Volume oli mesin', 'Selang & radiator coolant']
	}
];

export const beforeAfterComparisons: BeforeAfterComparison[] = [
	{
		metric: 'Getaran Awal CVT',
		before: 'Gredek di 10–25 km/jam',
		after: 'Halus & responsif instan',
		gain: 'Bebas Getar'
	},
	{
		metric: 'Efisiensi Pembakaran',
		before: 'Boros & tarikan tertahan',
		after: 'Throttle bersih & idle stabil',
		gain: '+12% Irit'
	},
	{
		metric: 'Jarak Pengereman',
		before: 'Tuas dalam & bunyi decit',
		after: 'Pakem presisi & senyap',
		gain: 'Aman Optimal'
	}
];

export const mechanics: MechanicProfile[] = [
	{
		id: 'mek-bagus',
		name: 'Bagus Santoso',
		role: 'Kepala Mekanik & Spesialis Injeksi EFI',
		certification: 'Sertifikasi Teknis Level 3',
		specialization: 'Diagnostik ECU, Throttle Body & Kelistrikan',
		experience: '11 tahun pengalaman bengkel resmi & independen',
		initials: 'BS',
		completedCount: '4.800+ Unit'
	},
	{
		id: 'mek-rizky',
		name: 'Rizky Pratama',
		role: 'Mekanik Senior CVT & Transmisi',
		certification: 'Sertifikasi Otomotif BNSP',
		specialization: 'CVT Matic, Kopling Manual & Sistem Pengereman',
		experience: '8 tahun menangani motor matic & sport 150–250cc',
		initials: 'RP',
		completedCount: '3.600+ Unit'
	},
	{
		id: 'mek-deni',
		name: 'Deni Kurniawan',
		role: 'Spesialis Express Pit & Tune-Up',
		certification: 'Certified Pit Technician',
		specialization: 'Servis Berkala Cepat, Pelumasan & Kaki-Kaki',
		experience: '6 tahun ahli pengerjaan presisi di jalur cepat',
		initials: 'DK',
		completedCount: '3.100+ Unit'
	}
];

export const testimonials: TestimonialItem[] = [
	{
		id: 't1',
		customer: 'Dimas Aditya',
		bike: 'Yamaha NMAX 155',
		packageUsed: 'Servis CVT / Rantai & Rem',
		rating: '5.0',
		quote:
			'Gredek di tarikan awal langsung hilang. Enaknya booking slot pagi, datang langsung masuk bay dan selesai tepat 45 menit.'
	},
	{
		id: 't2',
		customer: 'Nadia Putri',
		bike: 'Honda Vario 160',
		packageUsed: 'Servis Ringan & Tune-Up',
		rating: '4.9',
		quote:
			'Estimasi biayanya benar-benar transparan di awal. Tidak ada tambahan part aneh-aneh tanpa konfirmasi dulu ke saya.'
	},
	{
		id: 't3',
		customer: 'Fajar Ramadhan',
		bike: 'Honda CBR150R',
		packageUsed: 'Inspeksi Kelistrikan & Injeksi',
		rating: '5.0',
		quote:
			'Scanner ECU-nya cepat mendeteksi sensor yang kotor. Tarikan rpm atas kembali enteng dan dikasih garansi servis 14 hari.'
	}
];

export const workshopInfo: WorkshopInfo = {
	brand: 'GarasiNusa MotoCare',
	tagline:
		'Bengkel reservasi servis motor modern dengan sistem estimasi biaya transparan, peralatan diagnostik injeksi, dan mekanik bersertifikat.',
	address: 'Jl. RS Fatmawati Raya No. 72, Cilandak, Jakarta Selatan 12430',
	hours: ['Senin – Sabtu: 08.00 – 17.30 WIB', 'Minggu: 09.00 – 15.00 WIB'],
	whatsapp: '+62 811-9420-8812',
	email: 'reservasi@garasinusa.id'
};

export function formatRupiah(amount: number): string {
	return `Rp ${amount.toLocaleString('id-ID')}`;
}
