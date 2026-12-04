import { prisma } from '#lib/prisma.ts';

import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';

export const load: PageServerLoad = async () => {
    try {
        const daftarBooking = await prisma.booking.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return { daftarBooking };
    } catch (error) {
        console.error("Gagal memuat data booking:", error);
        return { daftarBooking: [] };
    }
};

export const actions: Actions = {
    updateStatus: async ({ request }) => {
        const data = await request.formData();
        const id = data.get('id')?.toString();
        const status = data.get('status')?.toString();

        if (!id || !status) return fail(400, { message: 'Data tidak lengkap' });

        try {
            await prisma.booking.update({ where: { id }, data: { status } });
            return { success: true };
        } catch (error) {
            return fail(500, { message: 'Gagal memperbarui status' });
        }
    },

    deleteBooking: async ({ request }) => {
        const data = await request.formData();
        const id = data.get('id')?.toString();

        if (!id) return fail(400, { message: 'ID tidak valid' });

        try {
            await prisma.booking.delete({ where: { id } });
            return { success: true };
        } catch (error) {
            return fail(500, { message: 'Gagal menghapus data' });
        }
    }
};