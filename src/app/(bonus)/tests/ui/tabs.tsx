'use client';

import * as Tabs from '@radix-ui/react-tabs';
import Link from 'next/link';
import styles from './styles.module.css';
import { tests } from './tests';

const categories = [
	'All Tests',
	'Language Level',
	'Profession Choice',
	'Course Selection',
	'Programming Languages',
	'Final Tests',
];

export default function TestsTabs() {
	return (
		<Tabs.Root defaultValue='All Tests'>
			{/* List of buttons */}
			<Tabs.List className={styles.tabsList}>
				{categories.map((category) => (
					<Tabs.Trigger key={category} value={category} className={styles.category}>
						{category}
					</Tabs.Trigger>
				))}
			</Tabs.List>

			{/* Tab content */}
			{categories.map((category) => (
				<Tabs.Content key={category} value={category} className={styles.tabContent}>
					<div className={styles.coursesGrid}>
						{tests
							.filter((test) => {
								// For "All Tests" show everything
								if (category === 'All Tests') return true;
								// For others — show by category
								return test.category === category;
							})
							.map((test) => (
								<Link key={test.id} href={test.href} className={styles.card}>
									<img src={test.image} alt={test.title} width={373} height={250} />
								</Link>
							))}
					</div>
				</Tabs.Content>
			))}
		</Tabs.Root>
	);
}
