export interface Question {
	id: number;
	text: string;
	description: string;
	options: { value: string; label: string }[];
}

export const questions: Question[] = [
	{
		id: 1,
		text: 'You are going to learn programming in order to...',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Work in a large IT company' },
			{ value: 'b', label: 'Work from home (freelance)' },
			{ value: 'c', label: 'Work in a web studio' },
			{ value: 'd', label: 'For your own project' },
		],
	},
	{
		id: 2,
		text: 'When creating a website, what would you like to work with the most?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'With the appearance of the website' },
			{ value: 'b', label: 'With the logic of the website' },
		],
	},
	{
		id: 3,
		text: 'How much time are you willing to spend to acquire a new IT profession?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: '1-2 months' },
			{ value: 'b', label: '3-4 months' },
			{ value: 'c', label: '4-6 months' },
			{ value: 'd', label: 'More than 6 months' },
		],
	},
	{
		id: 4,
		text: 'What kind of projects do you prefer to work on as a programmer?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Websites' },
			{ value: 'b', label: 'Online services like online banking or payment systems' },
			{ value: 'c', label: 'Projects aimed at business automation' },
			{ value: 'd', label: 'Mobile applications' },
			{ value: 'e', label: 'Games' },
		],
	},
	{
		id: 5,
		text: 'Which programming language are you leaning towards?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Not leaning towards any yet' },
			{ value: 'b', label: 'PHP' },
			{ value: 'c', label: 'Java' },
			{ value: 'd', label: 'JavaScript' },
			{ value: 'e', label: 'C++' },
		],
	},
	{
		id: 6,
		text: 'Have you worked in the IT field before?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Yes' },
			{ value: 'b', label: 'No' },
			{ value: 'c', label: 'A little bit' },
		],
	},
	{
		id: 7,
		text: 'Which statement fits you the most?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'I want to study as easily as possible' },
			{
				value: 'b',
				label: "I am ready for a lot of hard work. I know what it's all for",
			},
			{ value: 'c', label: 'The most important thing is for the learning to be interesting' },
		],
	},
];
