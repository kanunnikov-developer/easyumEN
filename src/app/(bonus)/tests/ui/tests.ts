interface Test {
	id: string;
	title: string;
	image: string;
	category: string;
	href: string;
}

// Example data (can be replaced with props)
export const tests: Test[] = [
	{
		id: '1',
		title: 'Determine your English language level',
		image: '/bonus/tests/english.png',
		category: 'Language Level',
		href: 'tests/english-level',
	},
	{
		id: '2',
		title: 'Which IT profession suits me',
		image: '/bonus/tests/it.png',
		category: 'Profession Choice',
		href: 'tests/it-professiay',
	},
	{
		id: '3',
		title: 'Which course to choose for study',
		image: '/bonus/tests/courses.png',
		category: 'Course Selection',
		href: 'tests/search-course-for-me',
	},
	{
		id: '4',
		title: 'Which programming language to choose for learning',
		image: '/bonus/tests/language.png',
		category: 'Programming Languages',
		href: 'tests/programming-language',
	},
	{
		id: '5',
		title: 'Software Testing: Final test with certificate',
		image: '/bonus/tests/qaTest.png',
		category: 'Final Tests',
		href: 'tests/testqa',
	},
];
