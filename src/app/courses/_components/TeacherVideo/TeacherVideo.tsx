import Image from 'next/image';
import styles from './styles.module.css';

export default function TeacherVideo() {
	return (
		<section className={styles.teacherVideo}>
			<div className={styles.circle1}></div>
			<div className={styles.circle2}></div>
			<div className={styles.circle5}></div>
			<div className={styles.teacherVideo__row}>
				<h2>
					Assistant <span className='accent'>about the course</span>
				</h2>
				<div className={styles.teacherVideo__content}>
					<div className={styles.teacherVideo__image}>
						<Image
							src='/courses/ui/teacherVideo/teacherImage.svg'
							alt='Meet your instructor! Kristina will tell you what awaits you in this course 💙'
							width={441}
							height={465}
						/>
					</div>
					<div className={styles.teacherVideo__video}>
						<video
							autoPlay
							muted
							playsInline
							controls
							preload='metadata' // или "auto", если хочешь быстрее начать
							// poster="/path/to/poster.jpg" // опционально — картинка до загрузки
							className={styles.videoPlayer} // для стилей
						>
							<source src='https://msk.avenue.school/wp-content/uploads/2024/03/IntroTarget.mp4' type='video/mp4' />
						</video>
					</div>
				</div>
			</div>
		</section>
	);
}
