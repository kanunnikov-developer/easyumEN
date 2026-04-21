'use server';

import { z } from 'zod';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
	host: process.env.SMTP_HOST,
	port: Number(process.env.SMTP_PORT),
	secure: true,
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASS,
	},
});

const finalStepSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, 'Name is too short')
		.max(60, 'Name is too long')
		.regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters'),

	phone: z
		.string()
		.trim()
		.min(9, 'Phone number is too short')
		.max(20, 'Phone number is too long')
		.regex(/^[\d\s+()\-–—]{9,20}$/, 'Phone number should contain only digits, spaces, +, -, brackets'),
});

export type SubmitFormState = {
	success: boolean;
	error: string | null;
	fieldErrors?: {
		name?: string;
		phone?: string;
	};
};

export async function submitTestForm(prevState: SubmitFormState, formData: FormData): Promise<SubmitFormState> {
	// ── Get data ───────────────────────────────
	const rawName = formData.get('name') as string | null;
	const rawPhone = formData.get('phone') as string | null;
	const rawAnswers = formData.get('answers') as string | null;

	// ── Parse answers (they come as a JSON string) ──
	let answers: Record<number, string> = {};
	if (rawAnswers) {
		try {
			answers = JSON.parse(rawAnswers);
		} catch (err) {
			return {
				success: false,
				error: 'Invalid answer format',
			};
		}
	}

	// ── Zod Validation ─────────────────────────────────
	const parseResult = finalStepSchema.safeParse({
		name: rawName ?? '',
		phone: rawPhone ?? '',
	});

	if (!parseResult.success) {
		const fieldErrors = parseResult.error.flatten().fieldErrors;
		return {
			success: false,
			error: 'Please check the entered data',
			fieldErrors: {
				name: fieldErrors.name?.[0],
				phone: fieldErrors.phone?.[0],
			},
		};
	}

	// Data is now valid
	const { name, phone } = parseResult.data;

	const message = `New test result: Which programming language to choose!
	Name: ${name}
	Phone: ${phone}
	Answers:
	${Object.entries(answers)
		.map(([qId, val]) => `Question ${qId}: ${val}`)
		.join('\n')}`;

	try {
		await transporter.sendMail({
			from: `Test: Programming Language <${process.env.SMTP_USER}>`,
			to: process.env.YOUR_EMAIL,
			subject: `New test result: ${name}`,
			text: message,
		});

		return {
			success: true,
			error: null,
		};
	} catch (err: any) {
		console.error('SMTP send error:', err.message || err);
		return { success: false, error: 'Error sending results to email' };
	}
}
