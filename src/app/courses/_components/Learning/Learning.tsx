import Image from 'next/image';
import styles from './styles.module.css';

interface Item {
	title: string;
	description: string;
	img: string;
	number: string;
}

interface Props {
	items: Item[];
}

export default function Learning({ items }: Props) {
	return (
		<section className={styles.learning}>
			<div className={styles.text}>
				<h2>
					We teach what <span className='accent'>matters most</span>
				</h2>
				<p>
					We have designed the program based on employer expectations. These are the skills most often required in
					job vacancies and in practice.
				</p>
			</div>
			<div className={styles.grid}>
				{items.map((item, index) => (
					<div className={styles.card} key={index}>
						<div className={styles.card__image}>
							<Image src={item.img} alt='' width={173} height={173} className={styles.card__img} />
							<span>{item.number}</span>
						</div>
						<div className={styles.card__text}>
							<p>{item.title}</p>
							<span>{item.description}</span>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
