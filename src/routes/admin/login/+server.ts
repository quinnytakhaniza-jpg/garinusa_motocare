import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const POST: RequestHandler = async ({ request, cookies }) => {
	try {
		const { username, password } = await request.json();

		// Cari user di database tabel User
		const user = await prisma.user.findUnique({
			where: { username }
		});

		if (!user || user.password !== password) {
			return json({ success: false, message: 'Username atau password salah!' }, { status: 401 });
		}

		// Jika cocok, buat session cookie sederhana
		cookies.set('admin_session', user.id, {
			path: '/',
			httpOnly: true,
			secure: false,
			maxAge: 60 * 60 * 24 // 1 hari
		});

		return json({ success: true, message: 'Login berhasil!' });
	} catch (error) {
		console.error('Login error:', error);
		return json({ success: false, message: 'Terjadi kesalahan pada server.' }, { status: 500 });
	}
};