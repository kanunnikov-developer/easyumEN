import Image from 'next/image';
import styles from './styles.module.css';

interface Props {
	company_title: string;
}

export default function Work({ company_title }: Props) {
	return (
		<section className={styles.work}>
			<div className={styles.text}>
				<h2>
					We will help you <span className='accent'>find your dream job</span>
				</h2>
				<p>The EasyUM team is ready to do everything possible for your earliest employment.</p>
			</div>
			<div className={styles.grid}>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/work/1.svg' alt='Work image' width={200} height={200} className={styles.img} />
					</div>
					<p>We will format your resume and portfolio in the best way possible</p>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/work/2.svg' alt='Work image' width={200} height={200} className={styles.img} />
					</div>
					<p>We will prepare you for the interview and work through common questions</p>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/work/3.svg' alt='Work image' width={200} height={200} className={styles.img} />
					</div>
					<p>We will send the resumes of the best students to our partner companies</p>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/work/4.svg' alt='Work image' width={200} height={200} className={styles.img} />
					</div>
					<p>We will teach you how to search for vacancies and behave professionally at interviews</p>
				</div>
			</div>
			<div className={styles.statistics}>
				<div className={styles.statistics__block}>
					<span className={styles.number}>75%</span>
					<div className={styles.statistics__text}>
						<p>
							Of graduates <br />
							find a job
						</p>
						<span>Within 2 months after graduation</span>
					</div>
				</div>
				<div className={styles.statistics__block}>
					<span className={styles.number}>992</span>
					<div className={styles.statistics__text}>
						<p>
							Companies are waiting for <br />
							{company_title}
						</p>
						<span>According to data collected on hh.ru</span>
					</div>
				</div>
			</div>
		</section>
	);
}
