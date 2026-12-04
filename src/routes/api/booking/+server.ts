import { json } from '@sveltejs/kit';
import { prisma } from '#lib/prisma.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const body = await request.json();

        // Buat data unik untuk booking
        const bookingCode = 'MC-' + Math.floor(100000 + Math.random() * 900000);
        const queueNumber = 'A-' + Math.floor(10 + Math.random() * 90);

        // Eksekusi simpan ke database PostgreSQL via Prisma
        const newBooking = await prisma.booking.create({
            data: {
                bookingCode: String(bookingCode),
                queueNumber: String(queueNumber),
                ownerName: String(body.ownerName || body.namaPelanggan || 'Pelanggan'),
                whatsapp: String(body.whatsapp || '08123456789'),
                bikeModel: String(body.bikeModel || body.tipeMotor || 'Motor Umum'),
                packageId: String(body.packageId || '1'),
                packageTitle: String(body.packageTitle || body.paketServis || 'Servis Ringan'),
                packagePrice: String(body.packagePrice || 'Rp 95.000'),
                visitDate: String(body.visitDate || '2026-12-03'),
                visitTime: String(body.visitTime || '08.00 – 09.00 WIB'),
                mechanic: String(body.mechanic || 'Mekanik Umum'),
                complaintNotes: String(body.complaintNotes || body.keluhan || '')
            }
        });

        return json({ 
            success: true, 
            message: 'E-Ticket berhasil diterbitkan!', 
            data: newBooking 
        });
    } catch (error: any) {
        console.error('GAGAL TOTAL DI SERVER:', error.message || error);
        return json({ 
            success: false, 
            message: 'Gagal menyimpan data ke database.' 
        }, { status: 500 });
    }
};