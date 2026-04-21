import styles from './styles.module.css';
import CoursesTabs from './ui/Tabs';

export default function Courses() {
	return (
		<section className={styles.courses}>
			<h2>
				<span className='accent'>Starting</span> {'\n'}dates of upcoming courses
			</h2>
			<div className={styles.tabs}>
				<CoursesTabs />
			</div>
		</section>
	);
}
