import Image from 'next/image';
import styles from './styles.module.css';

interface Props {
	mounth: string;
	programs: string;
}

export default function Duration({ mounth, programs }: Props) {
	return (
		<section className={styles.duration}>
			<h2>
				Why is your <span className='accent'>course {mounth}</span>, while others take 1-2 years?
			</h2>
			<p className={styles.duration__desc}>
				Unlike schools with 1-2 year programs, we provide the specific knowledge and skills that help you get
				hired. You will easily learn everything else as you perform tasks in the process of working. <br />
				<br />
				With EasyUM courses, you save time and money while mastering the essentials for your specific goal today –
				working as a <b>{programs}</b> in a good company.
			</p>
			<div className={styles.profit}>
				<div className={styles.image}>
					<Image src='/courses/ui/girl.svg' alt='Comparison image' width={370} height={450} />
				</div>
				<div className={styles.profit__text}>
					<p className={styles.title}>
						1-2 years is a long time, and not everyone has the motivation or opportunity to continue studying
						actively. The results speak for themselves:
					</p>
					<div className={styles.statistics}>
						<div className={styles.statistics__item}>
							<p>Duration {`\n`} 1-2 years</p>
							<div className={styles.statistics__item__desc}>
								<span className={styles.procent}>15%</span>
								<span className={styles.description}>of students finish {`\n`}the course</span>
							</div>
						</div>
						<div className={styles.statistics__item}>
							<p>Duration {`\n`} 5-8 months</p>
							<div className={styles.statistics__item__desc}>
								<span className={styles.procent}>75%</span>
								<span className={styles.description}>of our students finish the course and find a job</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
