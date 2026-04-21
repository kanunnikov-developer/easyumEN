import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import { dateStart, sale } from '../../startCourses.info';
import Hero from '../../_components/Hero/Hero';
import GetLesson from '../../_components/GetLesson/GetLesson';
import Description from '../../_components/Description/Description';
import Lider from '../../_components/Lider/Lider';
import Suitable from '../../_components/Suitable/suitable';
import FinalProject from '../../_components/FinalProject/FinalProject';
import Instruments from '../../_components/Instruments/Instruments';
import Learning from '../../_components/Learning/Learning';
import GetLessonBlock from '../../_components/GetLesson/Block/GetLessonBlock';
import Programm from '../../_components/Programm/Programm';
import Certificate from '../../_components/Certificate/Certificate';
import Work from '../../_components/Work/Work';
import FormatLearning from '../../_components/FormatLearning/FormatLearning';
import EasyUm from '../../_components/EasyUm/Easyum';
import Metodist from '../../_components/Metodist/Metodist';
import TeacherSwiper from '../../_components/TeacherSwiper/TeacherSwiper';
import Reviews from '@/app/_components/Reviews/Reviews';
import Duration from '../../_components/Duration/Duration';
import PhotosComponent from '@/components/photos/photosComponent';
import { Suspense } from 'react';
import Tariffs from '../../_components/Tariffs/Tariffs';
import getRegion from '@/lib/getRegion';
import FAQ from '../../_components/FAQ/FAQ';
import Circle from '@/app/_components/Circle/Circle';
import { headers } from 'next/headers';
import { Metadata } from 'next';
import { calculatePrices } from '@/lib/priceCalculator';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Россия';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Frontend Developer Course - Learn Front-end JavaScript from Scratch in ${city}`,
		description: `Enroll in our JavaScript Front-end development course and become a professional in 5 months! Training from scratch, online format, practical tasks, and mentor support in ${city}.`,
		keywords: ['Frontend Developer courses', 'Frontend Developer courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Frontend Developer Course - Learn Front-end JavaScript from Scratch in ${city}`,
			description: `Enroll in our JavaScript Front-end development course and become a professional in 5 months! Training from scratch, online format, practical tasks, and mentor support in ${city}.`,
			url: '/courses/web-development/javascript-front-end',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Frontend Developer Course from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/web-development/javascript-front-end`,
		},
	};
}

const course = {
	title: dateStart[12].course,
	description_one:
		'Master the profession from scratch and be ready for your first job in just 5 months. Learn to create stunning interfaces for websites and applications using JavaScript.',
	description_two: 'Fill your portfolio with 3 projects and compete for positions alongside experienced practitioners.',
	img: 'web/javascript-front-end/hero.svg',
	date: dateStart[12].date,
	duration: '5 months',
	duration_number: 5,
	price: dateStart[12].price,
	imgCourse: dateStart[12].imgCourse,
};

const suitable = [
	{
		img: '/courses/ui/suitable/1.png',
		title: 'Beginners',
		description: 'You have never worked in IT, but now you are determined to get there quickly.',
	},
	{
		img: '/courses/ui/suitable/2.png',
		title: 'Novices',
		description: 'You want to structure your knowledge, practice, and get feedback from a mentor.',
	},
	{
		img: '/courses/ui/suitable/3.png',
		title: 'Layout Designers',
		description:
			'You have worked as a layout designer but realized you are capable of more. You already know 1/4 of Front-end – so go for it!',
	},
	{
		img: '/courses/ui/suitable/4.png',
		title: 'Other Programmers',
		description:
			'You know another programming language or even several, but need to learn JavaScript.',
	},
];

const instruments = [
	{
		img: '/courses/ui/instruments/javascript.svg',
		title: 'JavaScript',
		description: 'Programming language for creating dynamic websites',
	},
	{
		img: '/courses/ui/instruments/react.svg',
		title: 'React',
		description: 'Open-source JavaScript library for building user interfaces',
	},
	{
		img: '/courses/ui/instruments/redux.svg',
		title: 'Redux',
		description: 'State management library for React applications',
	},
	{
		img: '/courses/ui/instruments/git.svg',
		title: 'GitHub',
		description: 'The largest web service for hosting IT projects and collaborative development.',
	},
	{
		img: '/courses/ui/instruments/vue.svg',
		title: 'Vue',
		description: 'Progressive framework for building flexible web applications',
	},
	{
		img: '/courses/ui/instruments/bootstrap.svg',
		title: 'Bootstrap',
		description: 'Framework for fast and responsive web development',
	},
	{
		img: '/courses/ui/instruments/jQuery.svg',
		title: 'jQuery',
		description: 'Library for simplifying JavaScript and HTML interactions',
	},
	{
		img: '/courses/ui/instruments/html.svg',
		title: 'HTML 5',
		description: 'Markup language for structuring web page content',
	},
	{
		img: '/courses/ui/instruments/css.svg',
		title: 'CSS 3',
		description: 'Style language for designing the visual appearance of web pages',
	},
	{
		img: '/courses/ui/instruments/ajax.svg',
		title: 'XHR and AJAX',
		description: 'Technologies for asynchronous data exchange between the browser and server.',
	},
];

const learning = [
	{
		title: 'JavaScript Programming',
		description:
			'Learn basic concepts, syntax, object-oriented programming, and solve problems using algorithms',
		img: '/courses/ui/learning/2.svg',
		number: '01',
	},
	{
		title: 'Layout Design',
		description:
			'You will build websites using HTML and CSS. Master layout design for browsers, smartphones, and other devices',
		img: '/courses/ui/learning/14.svg',
		number: '02',
	},
	{
		title: 'Modern Tools',
		description: 'Get acquainted with Redux and React libraries, and the Vue.js framework',
		img: '/courses/ui/learning/12.svg',
		number: '03',
	},
	{
		title: 'Front-end Development',
		description: 'Become capable of developing interactive, living interfaces',
		img: '/courses/ui/learning/6.svg',
		number: '04',
	},
	{
		title: 'Teamwork',
		description: 'Effectively work in a team with other developers, designers, and team leads.',
		img: '/courses/ui/learning/15.svg',
		number: '05',
	},
	{
		title: 'Back-end Basics',
		description: 'Learn to connect client and server parts, working with APIs and the Node.js platform.',
		img: '/courses/ui/learning/8.svg',
		number: '06',
	},
];

const programs = [
	{
		title:
			'Introduction to web development and the Internet. Breakdown of key terms. Analysis of all stages of website creation. Introduction to the HTML markup language. Block and inline elements. Document flow.',
	},
	{
		title: 'Types of elements. Element attributes. Hyperlinks. Working with images and their varieties.',
	},
	{
		title: 'CSS Basics: basic syntax, selectors, classes, inheritance, and cascading.',
	},
	{
		title:
			'Complex selectors, pseudo-classes, and pseudo-elements. Working with fonts. Families, styles, connection methods.',
	},
	{
		title:
			'Backgrounds. All background properties. Table layout. Lists. Forms. Creating an interactive feedback form. All types of input fields and their attributes. Sending data to the server.',
	},
	{
		title:
			'Block layout. The Box Model concept. Margins. Padding. Floating. Inline-block elements. Positioning. Borders. Product card layout.',
	},
	{
		title:
			'Photoshop for the layout designer. Starting the layout. Semantic layout. HTML 5. Website layout from a ready-made PSD template. Practicing checkboxes and radio buttons.',
	},
	{
		title:
			'Responsive layout. Media queries. Desktop-first website layout. Detailed analysis of SASS, LESS, SASS, PostCSS. Mobile-first website layout. Flexbox layout. Overview of the Figma graphic editor.',
	},
	{
		title:
			'BEM, OOCSS, SMACSS, Atomic CSS layout methodologies. SVG and WEBP images. Analyzing and building complex blocks. Flexbox and its properties.',
	},
	{
		title:
			'Bringing the site to life. Selecting and connecting a library to the page. Working with JavaScript. Popular jQuery plugins. Creating a slider based on the Slick.js plugin.',
	},
	{
		title:
			'Transformations. Transitions. Animations. Overview of the Animate.css animation library. Git version control system. Gulp task runner. Configuring and automating tasks with Gulp.',
	},
	{
		title:
			'Introduction to JavaScript. WebStorm development environment. Creating your project and first program in JavaScript. Overview of Git version control system.',
	},
	{
		title:
			'JS Syntax. Variables, expressions, operators, their types, and interactions. Identifiers, literals. Data types in JavaScript.',
	},
	{
		title:
			'Functions in JavaScript. Arrow and anonymous functions. Function expressions. Creating and initializing an array. Pop/Push, Shift/Unshift commands.',
	},
	{
		title:
			'DOM (Tree). Definition and functions of DOM in JS. Navigating DOM elements (getElement* and querySelector*). Basics of event handling. jQuery library.',
	},
	{
		title:
			'Ajax. Background form submission. Background data loading. Prototype-based programming. OOP in JavaScript. Classes. JS Modules. WebPack. Node.js.',
	},
	{
		title:
			'Installing VueJS, getting to know the development environment. Writing the "Hello, world" application. Studying directives: v-if, v-for, v-on, v-model.',
	},
	{
		title:
			'Components in VueJS and their structure. Incoming data: props. Component events: $emit. Default values for props. Composite components. Areas of responsibility. Mixins. Single-file components. Working with the "To-Do List" application.',
	},
	{
		title:
			'Studying the DRY principle. Code reuse. Mixins. Application navigation. Working with the VueRouter library. Application route schema. Nested routes. router-link. Programmatic navigation. Passing parameters in a route. Props and route parameters.',
	},
	{
		title:
			'Application state management. Studying the Vuex library. Working with the store. Mutations. Getters. Working with the "Inventory Management" application.',
	},
	{
		title:
			'Server interaction. Studying the VueResource library. Application architecture on API. Handling responses. Application authorization.',
	},
	{
		title:
			'Custom project template. vue-cli utility. Building and publishing the final course work: "Sporting Goods Online Store" on hosting.',
	},
	{
		title:
			'ES2015 Basics. React.js Basics. Virtual DOM concept. React state. React Props. React element. Building components with JSX. Webpack + Babel.',
	},
	{
		title:
			'Component lifecycle. Component hierarchy. Component state. Webpack application builder. React Mixins. React Pure Render. Creating components using ES6 classes. Higher Order Components. Functional Components. Introduction to Redux.',
	},
	{
		title: 'Middleware in Redux. Redux dev tools. React / Redux application architecture. Asynchronous actions in Redux.',
	},
	{
		title:
			'React Router. React Router Hooks. Working with application navigation, links, and transitions, user authorization. Integration of React Router and Redux. Flux overview and structure.',
	},
	{
		title:
			'Working with immutable data. ImmutableJS by Facebook. Application testing. Writing unit tests for functions, reducers, actions, and components. Enzyme.',
	},
	{
		title: 'Selectors, code normalization. Working with React Performance. React application architecture.',
	},
];

const teachers = [
	{
		img: '/courses/ui/TeacherSwiper/kopanev.svg',
		name: 'Ilya Kopanev',
		description: 'Lead Software Engineer in a government organization. 9+ years of development experience',
	},
	{
		img: '/courses/ui/TeacherSwiper/vershkov.svg',
		name: 'Aleksey Vershkov',
		description: 'Middle Full-Stack Developer in a fintech project. 3+ years of development experience',
	},
	{
		img: '/courses/ui/TeacherSwiper/gugin.svg',
		name: 'Dmitry Gushchin',
		description: 'Senior Frontend Developer. Freelance. 4+ years of development experience',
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
					title={`What does a \n`}
					accent='Frontend Developer do?'
					description={`A Front-end developer is a specialist who creates the external part of websites and applications. It is their work you see when you visit an online store or a mobile app. \n\n They translate a design layout into code, take care of content styling, and the functionality of buttons and links. Their main task is to ensure everything on the site works quickly and is convenient for the user.`}
					img='/courses/web/javascript-front-end/description.svg'
				/>

				<Lider
					img='/courses/web/javascript-front-end/lider.svg'
					title='– your main partner in work'
					accent='JavaScript'
				/>

				<Description
					title={`Don't worry,`}
					accent="demand for Front-end developers won't decrease"
					description={`Russian and global businesses are actively moving online. Everyone needs professional websites and apps to keep their business afloat and remain competitive. \n\n On hh.ru alone, there are more than 2,000 vacancies available from companies like Sberbank, Wildberries, Kaspersky, and similar.`}
					img='/courses/web/javascript-front-end/demand.svg'
				/>

				<Suitable items={suitable} title='course?' accent='Who is this' />

				<FinalProject
					img='/courses/web/java-script-full-stack/finalProject.svg'
					title='Responsive, cross-browser online store website'
					description='In the process of working on the project, you will learn:'
					list={[
						'Write clean code in JavaScript',
						'Build websites using HTML & CSS',
						'Develop the client side of a site – Front-end',
						'Test the finished project',
						'Deploy the site to hosting',
					]}
				/>

				<Instruments instrument={instruments} />

				<Learning items={learning} />

				<GetLessonBlock course={course.title} />

				<Programm mounth={course.duration} programs={programs} />

				<Certificate img='/courses/web/javascript-front-end/certificate.svg' />

				<Work company_title='Frontend Developers' />

				<FormatLearning />

				<EasyUm />

				<Metodist
					img='voggaev.svg'
					course={course.title}
					name='Vladlen Vozhzhaev. Professional multi-language web developer. 10+ years of development experience.'
					description='Head of the AC Soft division at the Bauman Moscow State Technical University Creative Industries Center. Author of an HTML textbook. Developer of a domestic form builder.'
				/>

				<TeacherSwiper teachers={teachers} />

				<Reviews />

				<Duration mounth={course.duration} programs={course.title} />

				<section className={styles.photos}>
					<h2>
						<span className='accent'>Photos of on-site</span> classes {`\n`} at EasyUM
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
