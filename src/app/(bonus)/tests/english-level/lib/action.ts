// app/tests/action.ts
'use server';

import { z } from 'zod';
import nodemailer from 'nodemailer';
import { getResult, questions } from '../lib/questions';

const transporter = nodemailer.createTransport({
	host: process.env.SMTP_HOST,
	port: Number(process.env.SMTP_PORT),
	secure: true,
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASS,
	},
});

// Validation schema for the final step only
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

// Action state type
export type TestFormState = {
	error: string | null;
	fieldErrors?: { name?: string; phone?: string };
	success: boolean;
	score?: number;
	result?: string;
};

export async function submitTestForm(prevState: TestFormState, formData: FormData): Promise<TestFormState> {
	// Get data
	const rawName = formData.get('name') as string | null;
	const rawPhone = formData.get('phone') as string | null;
	const answersJson = formData.get('answers') as string | null;

	// Parse answers
	let answers: Record<number, string> = {};
	if (answersJson) {
		try {
			answers = JSON.parse(answersJson);
		} catch {
			return { error: 'Invalid answer format', success: false };
		}
	}

	// Validation
	const parsed = finalStepSchema.safeParse({
		name: typeof rawName === 'string' ? rawName : '',
		phone: typeof rawPhone === 'string' ? rawPhone : '',
	});

	if (!parsed.success) {
		const fieldErrors = parsed.error.flatten().fieldErrors;
		return {
			error: 'Please check the entered data',
			fieldErrors: {
				name: fieldErrors.name?.[0],
				phone: fieldErrors.phone?.[0],
			},
			success: false,
		};
	}

	// Calculate score
	let totalPoints = 0;
	questions.forEach((q) => {
		const answer = answers[q.id];
		if (answer) {
			totalPoints += (q.points as any)[answer] || 0;
		}
	});

	// Result (your function)
	const resultText = getResult(totalPoints);

	const data = {
		Name: parsed.data.name,
		Phone: parsed.data.phone,
		Result: totalPoints + ' points out of ' + questions.length,
		Test: 'Determine English level',
	};

	const formattedText = Object.entries(data)
		.map(([key, value]) => `${key}: ${value || 'Not specified'}`)
		.join('\n');

	try {
		await transporter.sendMail({
			from: `English Test <${process.env.SMTP_USER}>`,
			to: process.env.YOUR_EMAIL,
			subject: `New test result: ${parsed.data.name}`,
			text: formattedText,
		});

		return {
			error: null,
			success: true,
			score: totalPoints,
			result: resultText,
		};
	} catch (err: any) {
		console.error('SMTP send error:', err.message || err);
		return { success: false, error: 'Error sending results to email' };
	}
}
