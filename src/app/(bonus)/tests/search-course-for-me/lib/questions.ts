export interface Question {
	id: number;
	text: string;
	description: string;
	options: { value: string; label: string }[];
}

export const questions: Question[] = [
	{
		id: 1,
		text: 'Why do you want to change your profession?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'To go work in Europe/America' },
			{ value: 'b', label: 'I want to work from home (freelance)' },
			{ value: 'c', label: 'I want to work in a company' },
			{ value: 'd', label: 'I need new knowledge for my current job' },
			{ value: 'e', label: 'I want to develop my own business' },
			{ value: 'f', label: 'Broadening my horizons. Interested in studying several directions' },
		],
	},
	{
		id: 2,
		text: 'Which character trait is more like you?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Like a jeweler (precise and focused)' },
			{ value: 'b', label: 'Like a designer (creative and visual)' },
			{ value: 'c', label: 'Like an ethical HR manager' },
			{ value: 'd', label: 'Like a sales manager (driven and persuasive)' },
			{ value: 'e', label: 'Like a writer (thoughtful and descriptive)' },
			{ value: 'f', label: 'Like an administrator (organized and reliable)' },
		],
	},
	{
		id: 3,
		text: 'Have you been involved with IT professions before?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'I am a programmer / tester / layout designer' },
			{ value: 'b', label: 'Yes, studied a little bit at university' },
			{ value: 'c', label: 'No, but I started looking into it myself' },
			{ value: 'd', label: 'No, haven\'t studied it at all' },
		],
	},
	{
		id: 4,
		text: 'What do you want to be able to do at the end of the course?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'I want to be able to create/test programs' },
			{ value: 'b', label: 'I want to be a designer / 3D modeler' },
			{ value: 'c', label: 'I want to be able to create entire websites or individual parts of them' },
		],
	},
	{
		id: 5,
		text: 'How much time are you willing to spend on studying?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'up to 3 months' },
			{ value: 'b', label: '2 to 6 months' },
			{ value: 'c', label: '6 to 10 months' },
			{ value: 'd', label: 'more than 10 months' },
		],
	},
	{
		id: 6,
		text: 'What would you like to do when working on creating a website in a team?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Come up with the website\'s appearance' },
			{ value: 'b', label: 'Check the finished website for errors' },
			{ value: 'c', label: 'Promote it in search engines' },
			{ value: 'd', label: 'Work on writing the website\'s logic' },
		],
	},
	{
		id: 7,
		text: 'When faced with a complex and responsible task you haven\'t encountered before, you:',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Boldly take it on and try to solve it. Look for information on the internet' },
			{
				value: 'b',
				label: 'Panic a little, worry that you won\'t be able to handle it, but still try to solve it',
			},
			{ value: 'c', label: 'Try to use ready-made solutions from the internet' },
			{ value: 'd', label: 'Don\'t like taking responsibility for solving tasks you haven\'t encountered.' },
		],
	},
	{
		id: 8,
		text: 'It is important for you that your work provides the opportunity to:',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Work in a team rather than alone' },
			{ value: 'b', label: 'Show imagination and a creative approach' },
			{ value: 'c', label: 'Create order, structure information and processes' },
			{ value: 'd', label: 'Communicate with clients and influence other people' },
		],
	},
	{
		id: 9,
		text: 'You want your daily work to be free from:',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Uncertainty, instability' },
			{ value: 'b', label: 'Frequent communication with people' },
			{ value: 'c', label: 'Boredom, routine, and monotony' },
			{ value: 'd', label: 'Rules and standards' },
		],
	},
	{
		id: 10,
		text: 'Which profession appeals to you the most (regardless of income level)?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Engineer, designer (construction)' },
			{ value: 'b', label: 'Marketer, manager' },
			{ value: 'c', label: 'Musician, artist, photographer' },
			{ value: 'd', label: 'Consultant, psychologist, educator' },
		],
	},
];
