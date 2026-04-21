import Image from 'next/image';
import styles from './styles.module.css';

interface Programs {
	title: string;
}

interface Props {
	mounth: string;
	programs: Programs[];
}

export default function Programm({ mounth, programs }: Props) {
	return (
		<section id='program' className={styles.programm}>
			<div className={styles.text}>
				<div className={styles.top}>
					<h2>
						<span className='accent'>Course</span> Program
					</h2>
					<div className={styles.time}>
						<div className={styles.mounth}>{mounth}</div>
						<span>Course Duration</span>
					</div>
				</div>
				<p className={styles.description}>
					Average pace of the course: 4 hours per week in classes (theory and practice). After each lesson —
					practical tasks to practice new skills (8-12 hours per week).
				</p>
			</div>
			<div className={styles.programs}>
				{programs.map((program, index) => (
					<div className={styles.card} key={index}>
						<p>{program.title}</p>
					</div>
				))}
			</div>
			<div className={styles.bonus}>
				<div className={styles.bonus_text}>
					<p className={styles.bonus__title}>Bonus Module</p>
					<span>Three additional 2-hour lessons in which you will:</span>
					<ul>
						<li>
							Format your <b>portfolio</b> as part of the course
						</li>
						<li>
							Create a professional <b>resume</b>
						</li>
						<li>
							Prepare for and undergo a mock <b>interview</b> with a specialist
						</li>
					</ul>
				</div>
				<div className={styles.image}>
					<Image src='/courses/ui/programm/bonus.svg' alt='Bonus module image' width={366} height={250} />
				</div>
			</div>
		</section>
	);
}
