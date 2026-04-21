export interface Question {
	id: number;
	text: string;
	description: string;
	options: { value: string; label: string }[];
}

export const questions: Question[] = [
	{
		id: 1,
		text: 'What is your main goal in IT?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Become a high-demand developer' },
			{ value: 'b', label: 'Change profession with a job guarantee' },
			{ value: 'c', label: 'Create your own project/startup' },
			{ value: 'd', label: 'Master a digital profession (design, marketing, testing)' },
		],
	},
	{
		id: 2,
		text: 'What do you think is closer to you?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Testing and bug detection' },
			{ value: 'b', label: 'Design, appearance' },
			{ value: 'c', label: 'Advertising and marketing' },
			{ value: 'd', label: 'Management and business tasks' },
		],
	},
	{
		id: 3,
		text: 'Which one attracts you the most?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Web development (websites, web applications)' },
			{ value: 'b', label: 'Mobile development (iOS/Android applications)' },
			{ value: 'c', label: 'Server/backend development (data processing, logic)' },
		],
	},
	{
		id: 4,
		text: 'What is your experience at the moment?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Absolute beginner, just starting out' },
			{ value: 'b', label: 'Have basic knowledge (self-taught)' },
			{ value: 'c', label: 'Work in a related field' },
			{ value: 'd', label: 'Well-versed in the topic' },
		],
	},
	{
		id: 5,
		text: 'How much time are you willing to spend studying?',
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
		text: 'What type of learning is closer to you?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Practice from the first lesson, minimum theory' },
			{ value: 'b', label: 'Mentorship and working with a mentor' },
			{ value: 'c', label: 'Teamwork on real projects' },
		],
	},
	{
		id: 7,
		text: 'What is more important to you in the early stages?',
		description: 'Choose one answer option',
		options: [
			{ value: 'a', label: 'Quickly get the first result and find a job' },
			{ value: 'b', label: 'Build a solid foundation for your career' },
			{ value: 'c', label: 'Create a portfolio for freelance' },
			{ value: 'd', label: 'Get a diploma/certificate for your resume' },
		],
	},
];
