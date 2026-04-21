'use client';

import styles from './styles.module.css';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react'; // или свои иконки

export default function FAQ() {
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const faqItems = [
		{
			question: 'What is the average percentage of employed students?',
			answer:
				'Truth be told, about 70-75% of our graduates find employment on average within 2-3 months after finishing the course. The rest either did not complete the course for their own reasons or simply do not need a new job.',
		},
		{
			question: 'Can I enroll in the course if I do not have a Russian passport?',
			answer: 'Of course you can; a citizen of any country can take our course.',
		},
		{
			question: 'I am a complete beginner. Will I succeed?',
			answer:
				'You will! The course is designed for students who are starting completely from zero and know nothing about the IT field.',
		},
		{
			question: 'What if I work during the day? Can I study?',
			answer:
				'Yes! The course is specially designed for those who work and have only 2-4 hours of free time per week to do homework. The class schedule is built specifically for the evening so that it is comfortable to combine with work or study.',
		},
		{
			question: 'Where do on-site classes take place physically?',
			answer:
				'Moscow: city center (Paveletskaya metro station, 5 minutes away), Shlyuzovaya naberezhnaya 6 bldg 4. \n Kazan: city center, Chernyshevskogo 33. In all other cities, all our classes take place in coworking spaces in the city center. We also remind you that any of our courses can be taken ONLINE or via a VIDEO COURSE.',
		},
	];

	const toggleItem = (index: number) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<section className={styles.section}>
			<div className={styles.container}>
				<h2 className={styles.title}>
					Frequently Asked <span className='accent'>Questions</span>
				</h2>

				<div className={styles.list}>
					{faqItems.map((item, index) => (
						<div key={index} className={`${styles.item} ${openIndex === index ? styles.open : ''}`}>
							<button className={styles.question} onClick={() => toggleItem(index)}>
								<span>{item.question}</span>
								{openIndex === index ? <ChevronUp className={styles.icon} /> : <ChevronDown className={styles.icon} />}
							</button>

							<div className={styles.answerWrapper}>
								<div className={styles.answer}>{item.answer}</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
