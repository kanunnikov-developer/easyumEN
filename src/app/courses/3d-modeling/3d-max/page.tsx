import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import { dateStart, sale } from '../../startCourses.info';
import Hero from '../../_components/Hero/Hero';
import GetLesson from '../../_components/GetLesson/GetLesson';
import Description from '../../_components/Description/Description';
import Image from 'next/image';
import Suitable from '../../_components/Suitable/suitable';
import FinalProject from '../../_components/FinalProject/FinalProject';
import Learning from '../../_components/Learning/Learning';
import GetLessonBlock from '../../_components/GetLesson/Block/GetLessonBlock';
import Programm from '../../_components/Programm/Programm';
import Certificate from '../../_components/Certificate/Certificate';
import Work from '../../_components/Work/Work';
import FormatLearning from '../../_components/FormatLearning/FormatLearning';
import EasyUm from '../../_components/EasyUm/Easyum';
import Metodist from '../../_components/Metodist/Metodist';
import Reviews from '@/app/_components/Reviews/Reviews';
import Duration from '../../_components/Duration/Duration';
import PhotosComponent from '@/components/photos/photosComponent';
import { Suspense } from 'react';
import Tariffs from '../../_components/Tariffs/Tariffs';
import getRegion from '@/lib/getRegion';
import FAQ from '../../_components/FAQ/FAQ';
import Circle from '@/app/_components/Circle/Circle';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { calculatePrices } from '@/lib/priceCalculator';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'New York City';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `3Ds Max Course | Learn Visualization and Modeling in 3Ds Max Online or In-Person in ${city} — EasyUM`,
		description: `Sign up for the 3Ds Max course and learn computer graphics from scratch in 2.5 months! Online visualization and modeling training in 3Ds MAX, basic and advanced courses for interior designers and modeling.`,
		keywords: [
			'3D modeling courses',
			'3D visualization courses',
			'3D animation courses',
			'3D design courses',
			'3D online courses',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		openGraph: {
			title: `3Ds Max Course | Learn Visualization and Modeling in 3Ds Max Online or In-Person in ${city} — EasyUM`,
			description: `Sign up for the 3Ds Max course and learn computer graphics from scratch in 2.5 months! Online visualization and modeling training in 3Ds MAX, basic and advanced courses for interior designers and modeling.`,
			url: '/courses/3d-modeling/3d-max',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `3Ds Max Course in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/3d-modeling/3d-max`,
		},
	};
}

const course = {
	title: dateStart[24].course,
	description_one: 'Learn to develop 3D buildings, interiors, and animated characters.',
	description_two:
		'Master the key tools of Autodesk 3ds Max. Build a portfolio and start taking freelance projects or begin a career in 3D modeling.',
	img: 'threeD/3d-max/hero.svg',
	date: dateStart[24].date,
	duration: '2.5 months',
	duration_number: 2.5,
	price: dateStart[24].price,
	imgCourse: dateStart[24].imgCourse,
};

const suitable = [
	{
		img: '/courses/ui/suitable/1.png',
		title: 'Beginners',
		description:
			'Immerse yourself in 3D development on Autodesk 3ds Max from scratch and start taking your first projects in just 2.5 months.',
	},
	{
		img: '/courses/ui/suitable/2.png',
		title: '2D Artists',
		description:
			'Gain new knowledge, skills, and practical drawing experience. Transition to 3D and become a versatile artist.',
	},
	{
		img: '/courses/ui/suitable/3.png',
		title: 'Designers',
		description:
			'Master a new high-demand editor, learn to create 3D characters, interiors, and buildings, and work with animation.',
	},
	{
		img: '/courses/ui/suitable/4.png',
		title: 'Architects',
		description:
			'Learn to create realistic visualizations of architectural projects. Increase the value of your services.',
	},
];

const learning = [
	{
		title: 'Autodesk 3ds Max',
		description: "Get familiar with the editor's interface and functionality. Master basic tools",
		img: '/courses/ui/learning/39.svg',
		number: '01',
	},
	{
		title: 'Object Creation',
		description: 'Learn to create simple and complex 3D objects, apply modifiers and spline modeling',
		img: '/courses/ui/learning/40.svg',
		number: '02',
	},
	{
		title: 'Materials and Textures',
		description: 'Find out why materials are needed and how to set them up. Work with different types of textures',
		img: '/courses/ui/learning/41.svg',
		number: '03',
	},
	{
		title: 'Lighting',
		description: 'Work with various light sources and their parameters, learn to create object shadows',
		img: '/courses/ui/learning/42.svg',
		number: '04',
	},
	{
		title: 'Working with Cameras',
		description:
			'Learn to set up cameras in different rooms. Get acquainted with camera types and find the best angles for your shot',
		img: '/courses/ui/learning/43.svg',
		number: '05',
	},
	{
		title: 'Animation',
		description: 'Learn how to make a character move, blink, smile, and simulate speech',
		img: '/courses/ui/learning/44.svg',
		number: '06',
	},
];

const programs = [
	{
		title:
			'3D Max. General information: program features and limitations. Scope of application. Learning where to download and how to install the "3D Max" package.',
	},
	{
		title:
			'Interface. Features and breakdown of the main menu. Command panel, toolbar, viewports. Learning to work with the coordinate grid and create a simple 3D scene.',
	},
	{
		title:
			'Objects. General information, categories, and their purpose. Edges, faces, vertices, and their visibility. Bounding box. Learning to create simple objects and configure their parameters.',
	},
	{
		title:
			'Objects: Object groups and their technical purpose. Object selection tools. Learning to form object groups and edit them (stretch, compress, rotate, and move).',
	},
	{
		title:
			'Objects: Modifiers. Types and technical capabilities. MODIFY panel. Splines, types, and usage specifics. Learning to create and edit complex objects using 3D modifiers.',
	},
	{
		title:
			'Textures and Materials. Functions, varieties, technical limitations, and capabilities. Material libraries.',
	},
	{
		title:
			'Light and Camera. Light: sources, parameters, object shadows, and working with them. Camera: creation, setup parameters, and shooting types. Drawing shadows and searching for the best angle for your composition.',
	},
	{
		title:
			'Theoretical lecture: Rendering. Definition, functions. Visualization management tools. How to create an environment effect? Background and scene texture setup.',
	},
	{
		title:
			'Preparation for interior creation in 3D Max. Specifics of spatial work in 3D Max: Cartesian coordinate system, scale units. Blueprints, using raster images in 3D Max.',
	},
	{
		title:
			'Room. Working with layers: creating walls, openings. Introduction to polymodeling. Creating a "bare" model of a residential space.',
	},
	{
		title:
			'Cabinet Furniture. Polymodeling: modeling a kitchen, shelves, cabinets. Baseboards and cornices. Creating profiled products with BEVEL PROFILE. Profiled product modeling options. Drawing cornices and baseboards for our model.',
	},
	{
		title:
			'Doors and Windows. Creating symmetrical modular objects using the SYMMETRY modifier. Creating symmetrical doorways for your room.',
	},
	{
		title:
			'Accessories. Modeling chandeliers, vases, etc. Interior element modifiers: LOFT, LATHE. Creating decorative elements for your room.',
	},
	{
		title:
			'Upholstered Furniture. Polymodeling. Simulations and modifiers for creating realistic effects in upholstered furniture: drapery, fur, irregularities, and folds. Drawing a realistic design for residential upholstered furniture.',
	},
	{
		title:
			'Project Completion. Lighting and camera setup. Rendering and post-processing. Learning to convert a three-dimensional scene into a digital raster image for client presentation.',
	},
	{
		title:
			'Theoretical lecture: "Principal differences between game design and interior design. Game design: general terms, technical features, and limitations. Discussing the most common mistakes when creating a character.',
	},
	{
		title: 'Modeling a LOW POLY human figure. Modeling a character figure from primitive objects.',
	},
	{
		title:
			'Retopology over a LOW POLY human figure. Tools and algorithm for creating retopology in 3D Max. Creating a character model and their armor considering correct retopology placement.',
	},
	{
		title: 'Creating polygonal character armor. Modeling armor for the future character.',
	},
];

export default function Page() {
	return (
		<div className='container'>
			<div className={styles.page}>
				<Breadcrumbs />
				<Circle />

				<Hero
					title={course.title}
					description_one={course.description_one}
					description_two={course.description_two}
					img={course.img}
					date={course.date}
					duration={course.duration}
				/>

				<GetLesson course={course.title} />

				<Description
					title={`World of Creative Industries -`}
					accent={`3D Modeling`}
					description={`3D modeling and animation skills are now more in demand than ever. Game development, advertising, films, and cartoons all rely on 3D graphics. \n\n If you don't want to limit yourself to one field but want to master Autodesk 3ds Max for various tasks – this course is perfect for you. \n\n In practice, you will learn to work with textures and materials, light and shadows, master the rendering of objects, environments, buildings, interiors, and character animation.`}
					img='/courses/threeD/3d-max/description.svg'
				/>

				<section className={styles.why_work}>
					<h2>
						You will try yourself in the role of{`\n`}
						<span className='accent'>4 specialists:</span>
					</h2>
					<div className={styles.why_work__grid}>
						<div className={styles.why_work__card}>
							<div>
								<p className={styles.why_work_title}>3D Modeler</p>
								<p className={styles.why_work_description}>You will use 3ds Max at a confident level</p>
							</div>
							<p className={styles.why_work_number}>01</p>
						</div>
						<div className={styles.why_work__card}>
							<div>
								<p className={styles.why_work_title}>Character Artist</p>
								<p className={styles.why_work_description}>Conceive and create your own 3D character</p>
							</div>
							<p className={styles.why_work_number}>02</p>
						</div>
						<div className={styles.why_work__card}>
							<div>
								<p className={styles.why_work_title}>3D Animator</p>
								<p className={styles.why_work_description}>Bring your character to life with animation</p>
							</div>
							<p className={styles.why_work_number}>03</p>
						</div>
						<div className={styles.why_work__card}>
							<div>
								<p className={styles.why_work_title}>Interior Designer</p>
								<p className={styles.why_work_description}>Model the design of a living space</p>
							</div>
							<p className={styles.why_work_number}>04</p>
						</div>
					</div>
				</section>

				<section className={styles.create}>
					<h2>
						<span className='accent'>What is created</span> with Autodesk 3ds Max
					</h2>
					<p>
						The movie "Iron Man", "Avatar", two parts of "Harry Potter and the Deathly Hallows", the game "Mortal
						Kombat" – these are just some of the famous projects whose graphics were developed using this program
					</p>
					<div className={styles.create__grid}>
						<div className={styles.create_card}>
							<div className={styles.create_image}>
								<Image
									src='/courses/threeD/3d-max/create/1.svg'
									alt='Image'
									width={262}
									height={208}
									className={styles.create_img}
								/>
							</div>
							<p>Architectural projects</p>
						</div>
						<div className={styles.create_card}>
							<div className={styles.create_image}>
								<Image
									src='/courses/threeD/3d-max/create/2.svg'
									alt='Image'
									width={262}
									height={208}
									className={styles.create_img}
								/>
							</div>
							<p>Computer game worlds</p>
						</div>
						<div className={styles.create_card}>
							<div className={styles.create_image}>
								<Image
									src='/courses/threeD/3d-max/create/3.svg'
									alt='Image'
									width={262}
									height={208}
									className={styles.create_img}
								/>
							</div>
							<p>Interior design</p>
						</div>
						<div className={styles.create_card}>
							<div className={styles.create_image}>
								<Image
									src='/courses/threeD/3d-max/create/4.svg'
									alt='Image'
									width={262}
									height={208}
									className={styles.create_img}
								/>
							</div>
							<p>Characters and their animation</p>
						</div>
					</div>
				</section>

				<Suitable items={suitable} title='the course for?' accent='Who is' />

				<FinalProject
					img='/courses/threeD/3d-max/finalProject.svg'
					title='Living Space and 3D Character Design'
					description='During the project work, you will learn to:'
					list={[
						'Use 3ds Max at a confident level',
						'Model living space design',
						'Create 3D characters',
						'Animate developed characters',
						'Work with camera and light',
					]}
				/>

				<Learning items={learning} />

				<GetLessonBlock course={course.title} />

				<Programm mounth={course.duration} programs={programs} />

				<Certificate img='/courses/threeD/3d-max/certificate.svg' />

				<Work company_title='3D Modelers' />

				<FormatLearning />

				<EasyUm />

				<Metodist
					img='kolobkova.svg'
					course={course.title}
					name={`Natalia Kolobkova. Over 13 years of experience in design and modeling.`}
					description='Designer, visualizer, and teacher. Trains designers and architects in professional software (ArchiCad, 3Ds Max, Adobe Photoshop, etc.).'
				/>

				<Reviews />

				<Duration mounth={course.duration} programs={course.title} />

				<section className={styles.photos}>
					<h2>
						<span className='accent'>Photos of in-person</span> classes {`\n`} at EasyUM
					</h2>
					<PhotosComponent />
				</section>

				<Suspense
					fallback={
						<Tariffs
							city='Moscow'
							prices={calculatePrices(course.duration_number, 'it')}
							course={course.title}
							sale={sale.tariffs}
							imgCourse={course.imgCourse}
							mounth={course.duration_number}
						/>
					}
				>
					<Wrapper />
				</Suspense>

				<FAQ />
			</div>
		</div>
	);
}

async function Wrapper() {
	const region = await getRegion();

	const prices = calculatePrices(course.duration_number, region?.subdomain);

	return (
		<Tariffs
			city={region?.city}
			prices={prices}
			course={course.title}
			sale={sale.tariffs}
			imgCourse={course.imgCourse}
			mounth={course.duration_number}
		/>
	);
}
