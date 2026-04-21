// components/ui/Breadcrumbs.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './styles.module.css'; // или tailwind, cn и т.д.
import { useEffect } from 'react';

export default function Breadcrumbs() {
	const pathname = usePathname();

	// Разбиваем путь на сегменты
	const pathSegments = pathname.split('/').filter((segment) => segment !== ''); // убираем пустые

	// Можно добавить маппинг для красивых названий (опционально)
	const getLabel = (segment: string, index: number) => {
		// Примеры кастомных названий
		const map: Record<string, string> = {
			courses: 'Courses',
			'success-stories': 'Success Stories',
			employment: 'Employment',
			'english-level': 'English Level',
			'earch-course-for-me': 'Course Search',
			'it-professiay': 'IT Profession',
			'programming-language': 'Programming Language',
			'search-course-for-me': 'Course Search',
			testqa: 'Final: Software Testing',
			reviews: 'Reviews',
			payment: 'Payment & Refunds',
			docs: 'Documents',
			contact: 'Contacts',
			events: 'Trial Lessons',
			discounts: 'Discounts',
			programming: 'Programming',
			tests: 'EasyUM Tests',
			testing: 'Testing',
			'web-development': 'Web Development',
			design: 'Design',
			marketing: 'Marketing',
			'mobile-development': 'Mobile Development',
			'3d-modeling': '3D Modeling',
			other: 'Other Courses',

			'java-junior': 'Java Junior',
			'java-pro': 'Java Developer',
			'python-data-science': 'Python Analyst',
			'c-plus-plus': 'C++ Developer',
			'python-web-development': 'Python Developer',
			'java-middle-spring-hibernate': 'Java Middle',
			'php-junior': 'PHP Junior',

			'qa-pro': 'Software Testing',
			'testing-qa': 'Software Testing',
			'qa-avtomation': 'Java Testing',
			'python-qa-avtomation': 'Python Testing',

			'java-script-full-stack': 'JavaScript Full Stack',
			'javascript-front-end': 'JavaScript Front-End',
			'html-css-moskow': 'HTML/CSS Layout',
			'java-script-language': 'JavaScript',

			'web-design-ui-ux': 'Web Design UI/UX',
			'graphic-designer': 'Graphic Designer',
			'design-dlya-nachinayshih': 'Design Basics',

			smm: 'SMM Promotion',
			'internet-marketing': 'Internet Marketing',
			'reklama-ppc': 'Contextual Advertising',
			'reklama-vkontakte-telegram': 'Targeted Advertising',

			'java-android': 'Android Developer',
			'mobiledev-ios': 'iOS Developer',

			'3d-max': '3D Modeling',

			'pm-kurs': 'IT Project Manager',
			'manager-marketplace': 'Marketplace Manager',

			blog: 'Blog',
			'kto-takoj-front-end-razrabotchik': 'Who is a Front-end Developer',
			'testing-po-v-2026-godu': 'Software Testing in 2026',
			'kakoj-yazyk-programmirovaniya-uchit-pervym': 'Which Programming Language to Learn in 2026',
			'kak-voity-v-it-s-nula-2026': 'How to Enter IT from Scratch in 2026',
		};

		// Если сегмент — динамический id, можно показать "Курс Java" или что-то
		return map[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
	};

	// Строим крошки
	const crumbs = [
		{ label: 'Home', href: '/' },
		...pathSegments.map((segment, index) => {
			const href = '/' + pathSegments.slice(0, index + 1).join('/');
			return {
				label: getLabel(segment, index),
				href,
			};
		}),
	];

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'instant' });
	}, []);

	return (
		<nav aria-label='Breadcrumbs' className={styles.breadcrumbs}>
			{crumbs.map((crumb, index) => (
				<span key={crumb.href}>
					{index > 0 && <span className={styles.separator}> → </span>}
					{index === crumbs.length - 1 ? (
						<span className={styles.current}>{crumb.label}</span>
					) : (
						<Link href={crumb.href} className={styles.link}>
							{crumb.label}
						</Link>
					)}
				</span>
			))}
		</nav>
	);
}
