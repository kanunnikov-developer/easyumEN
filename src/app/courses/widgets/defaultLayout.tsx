import Link from 'next/link';
import { CardCourses } from '../lib/allCourses';
import styles from './styles.module.css';
import cn from 'classnames';

interface Props {
	title: string;
	span: string;
	activeTab: 'all' | 'programming' | 'testing' | 'web' | 'design' | 'marketing' | 'mobile' | 'threeD' | 'other';
	coursesCard: CardCourses[];
}

export default function DefaultLayout({ title, span, coursesCard, activeTab }: Props) {
	return (
		<div className={styles.defaultLayout}>
			<h1 className={cn(title === 'in Programming' && styles.programming)}>
				<span className='accent'>{span}</span> {title}
			</h1>
			<div className={styles.tabsList}>
				<Link href='/courses' className={cn(styles.category, activeTab === 'all' && styles.active)}>
					All courses
				</Link>
				<Link href='/courses/programming' className={cn(styles.category, activeTab === 'programming' && styles.active)}>
					Programming
				</Link>
				<Link href='/courses/testing' className={cn(styles.category, activeTab === 'testing' && styles.active)}>
					Testing
				</Link>
				<Link href='/courses/web-development' className={cn(styles.category, activeTab === 'web' && styles.active)}>
					Web Development
				</Link>
				<Link href='/courses/design' className={cn(styles.category, activeTab === 'design' && styles.active)}>
					Design
				</Link>
				<Link href='/courses/marketing' className={cn(styles.category, activeTab === 'marketing' && styles.active)}>
					Marketing
				</Link>
				<Link
					href='/courses/mobile-development'
					className={cn(styles.category, activeTab === 'mobile' && styles.active)}
				>
					Mobile Development
				</Link>
				<Link href='/courses/3d-modeling' className={cn(styles.category, activeTab === 'threeD' && styles.active)}>
					3D Modeling
				</Link>
				<Link href='/courses/other' className={cn(styles.category, activeTab === 'other' && styles.active)}>
					Other Courses
				</Link>
			</div>
			<div className={styles.tabContent}>
				<div className={styles.coursesGrid}>
					{coursesCard.map((card) => (
						<Link key={card.id} href={card.link} className={styles.card}>
							<img src={card.img} alt={card.img} width={373} height={250} />
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}
