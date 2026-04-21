import Image from 'next/image';
import styles from './styles.module.css';

interface Props {
	img: string;
}

export default function Certificate({ img }: Props) {
	return (
		<section className={styles.cert}>
			<div className={styles.image}>
				<Image src={img} alt='EasyUM Certificate' width={622} height={439} className={styles.img} />
			</div>
			<div className={styles.text}>
				<h2>
					You will receive an <br />
					<span className='accent'>EasyUM Certificate</span>
				</h2>
				<p>It will confirm that you have completed the course and serve as an additional credential when applying for jobs.</p>
			</div>
		</section>
	);
}
