// app/tests/action.ts
'use server';

import { z } from 'zod';
import { questions } from '../lib/questions';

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
};

export async function submitTestForm(prevState: TestFormState, formData: FormData): Promise<TestFormState> {
	// Get data
	const rawName = formData.get('name') as string | null;
	const rawPhone = formData.get('phone') as string | null;
	const answersJson = formData.get('answers') as string | null;
	const rawTotalPoints = formData.get('totalPoints') as string | null;

	// Parse answers
	let answers: Record<number, string> = {};
	if (answersJson) {
		try {
			answers = JSON.parse(answersJson);
		} catch {
			return { error: 'Invalid answer format', success: false };
		}
	}

	// Get and convert totalPoints
	const totalPoints = rawTotalPoints ? Number(rawTotalPoints) : 0;
	if (isNaN(totalPoints)) {
		console.warn('totalPoints is not a number:', rawTotalPoints);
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

	// TODO: here you can save to DB, send email/Telegram, etc.
	console.log('Test completed:', {
		Name: parsed.data.name,
		Phone: parsed.data.phone,
		Result: totalPoints + ' points out of 36',
		Test: 'Final Test: Software Testing',
	});

	return {
		error: null,
		success: true,
	};
}
