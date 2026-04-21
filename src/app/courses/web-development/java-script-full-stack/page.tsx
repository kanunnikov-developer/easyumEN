import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import { dateStart, sale } from '../../startCourses.info';
import Hero from '../../_components/Hero/Hero';
import GetLesson from '../../_components/GetLesson/GetLesson';
import Description from '../../_components/Description/Description';
import Image from 'next/image';
import Sallary from '../../_components/Salary/Salary';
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
import Reviews from '@/app/_components/Reviews/Reviews';
import Duration from '../../_components/Duration/Duration';
import PhotosComponent from '@/components/photos/photosComponent';
import getRegion from '@/lib/getRegion';
import Tariffs from '../../_components/Tariffs/Tariffs';
import { Suspense } from 'react';
import FAQ from '../../_components/FAQ/FAQ';
import Circle from '@/app/_components/Circle/Circle';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { calculatePrices } from '@/lib/priceCalculator';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Россия';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `JavaScript Full-Stack Developer Course | Fullstack Training from Scratch Online in ${city}`,
		description: `Enroll in our JavaScript Full-Stack developer courses and master the profession in 7 months! Online and in-person training in ${city}, affordable prices, and career assistance!`,
		keywords: [
			'JavaScript Full-Stack developer courses',
			'JavaScript Full-Stack developer courses for beginners',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `JavaScript Full-Stack Developer Course | Fullstack Training from Scratch Online in ${city}`,
			description: `Enroll in our JavaScript Full-Stack developer courses and master the profession in 7 months! Online and in-person training in ${city}, affordable prices, and career assistance!`,
			url: '/courses/web-development/java-script-full-stack',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `JavaScript Full-Stack Developer Course from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/web-development/java-script-full-stack`,
		},
	};
}

const course = {
	title: dateStart[11].course,
	description_one:
		'Become a self-sufficient web developer and independently handle all tasks related to creating websites and web applications.',
	description_two:
		'Build 4 major projects in your portfolio using modern JavaScript technologies and qualify for a Junior position in an IT company.',
	img: 'web/java-script-full-stack/hero.svg',
	date: dateStart[11].date,
	duration: '6 months',
	duration_number: 6,
	price: dateStart[11].price,
	imgCourse: dateStart[11].imgCourse,
};

const suitable = [
	{
		img: '/courses/ui/suitable/1.png',
		title: 'Beginners',
		description: 'Beginners with no programming experience – to learn correctly from the start and launch a career in IT efficiently.',
	},
	{
		img: '/courses/ui/suitable/2.png',
		title: 'Novices',
		description: 'We will help deepen and structure your knowledge, and provide feedback from experienced mentors.',
	},
	{
		img: '/courses/ui/suitable/3.png',
		title: 'Developers',
		description:
			'If you are in Front-end or Back-end development, we will help you expand your skills and increase your salary.',
	},
	{
		img: '/courses/ui/suitable/4.png',
		title: 'Specialists',
		description: 'You work in a related field and want to switch directions to earn more.',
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
		title: 'Publications',
		description: 'Independently publish your website on the Internet',
		img: '/courses/ui/learning/14.svg',
		number: '02',
	},
	{
		title: 'Modern Tools',
		description: 'Explore Redux, React libraries, and the Vue.js framework',
		img: '/courses/ui/learning/12.svg',
		number: '03',
	},
	{
		title: 'Front-end Development',
		description: 'Learn to develop interactive, living user interfaces',
		img: '/courses/ui/learning/6.svg',
		number: '04',
	},
	{
		title: 'Teamwork',
		description: 'Work effectively in a team with other developers, designers, and team leads.',
		img: '/courses/ui/learning/15.svg',
		number: '05',
	},
	{
		title: 'Back-end Basics',
		description: 'Learn to connect client and server parts, work with APIs and the Node.js platform.',
		img: '/courses/ui/learning/8.svg',
		number: '06',
	}]
		
	const programs = [
	{
		title:
			'Introduction to web development and the Internet. Breakdown of key terms. Analysis of all stages of website creation. Introduction to the HTML markup language. Block and inline elements. Document flow.',
	},
	{
		title: 'Types of elements. Element attributes. Hyperlinks. Images and their varieties.',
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
			'Responsive layout. Media queries. Desktop-first approach. Detailed analysis of SASS, LESS, SASS, PostCSS. Mobile-first approach. Flexbox layout. Overview of Figma.',
	},
	{
		title:
			'BEM, OOCSS, SMACSS, Atomic CSS layout methodologies. SVG and WEBP images. Analyzing and building complex blocks. Flexbox and its properties.',
	},
	{
		title:
			'Bringing the site to life. Selecting and connecting libraries. Working with JavaScript. Popular jQuery plugins. Creating a slider with Slick.js.',
	},
	{
		title:
			'Transformations. Transitions. Animations. Overview of Animate.css. Git version control system. Gulp task runner. Configuring and automating tasks with Gulp.',
	},
	{
		title:
			'Introduction to JavaScript. WebStorm development environment. Creating your first project and program. Overview of Git.',
	},
	{
		title:
			'JS Syntax. Variables, expressions, operators, their types, and interactions. Identifiers, literals. Data types in JavaScript.',
	},
	{
		title:
			'Functions in JavaScript. Arrow and anonymous functions. Function expressions. Creating and initializing arrays. Pop/Push, Shift/Unshift commands.',
	},
	{
		title:
			'DOM (Tree). Definition and functions of DOM in JS. Navigating DOM elements. Basics of event handling. jQuery library.',
	},
	{
		title:
			'Ajax. Background form submission. Background data loading. Prototype-based programming. OOP in JavaScript. Classes. JS Modules. WebPack. Node.js.',
	},
	{
		title:
			'Installing VueJS, getting to know the environment. Writing "Hello, world". Studying directives: v-if, v-for, v-on, v-model.',
	},
	{
		title:
			'Components in VueJS and their structure. Props and component events ($emit). Default values. Composite components. Areas of responsibility. Mixins. Single-file components. Working with a To-Do List app.',
	},
	{
		title:
			'Studying the DRY principle. Code reuse. Mixins. Application navigation with VueRouter. Application route schema. Nested routes. router-link. Programmatic navigation. Route parameters.',
	},
	{
		title:
			'Application state management with Vuex. Working with the store. Mutations. Getters. Working with an Inventory app.',
	},
	{
		title:
			'Server interaction with VueResource. Application architecture based on API. Handling responses. Application authorization.',
	},
	{
		title:
			'Custom project template. vue-cli utility. Building and publishing the final course work: "Sporting Goods Online Store" on hosting.',
	},
	{
		title:
			'ES2015 Basics. React.js Basics. Virtual DOM concept. React state and Props. React elements. JSX components. Webpack + Babel.',
	},
	{
		title:
			'Component lifecycle. Hierarchy and state. Webpack application builder. React Mixins. React Pure Render. Creating components using ES6 classes. HOCs. Functional Components. Intro to Redux.',
	},
	{
		title: 'Middleware in Redux. Redux dev tools. React / Redux architecture. Asynchronous actions.',
	},
	{
		title:
			'React Router and Hooks. Navigation, links, and transitions. User authorization. Integration of React Router and Redux. Flux overview.',
	},
	{
		title:
			'Working with immutable data (ImmutableJS). Application testing with Mocha and Chai. Unit testing for functions, reducers, actions, and components. Enzyme.',
	},
	{
		title: 'Selectors, code normalization. React Performance. React application architecture.',
	},
	{
		title:
			'Installing Node.js. Running your first program. Module system. Breakdown of key modules: Path, File System, Readline, etc. Overview of NPM.',
	},
	{
		title:
			'Asynchronous and synchronous requests. Event Loop features. Streams in Node.JS. Node.js as a web server. Working with files (fs module). Koa.JS framework. Configuration with config module.',
	},
	{
		title:
			'Methods for working with asynchronous code. EventEmitter module. Promises. Async/Await. Working with the Step module. Creating custom events.',
	},
	{
		title:
			'Express.js MVC framework. Templating with Pug or Handlebars. Working with cookies and error handling. Sessions and visitor management. MongoDB with Mongoose. Middleware.',
	},
	{
		title:
			'Socket.IO library. Implementing a simple chat with Socket.IO and Express.js. Authorization with Passport.JS.',
	},
	{
		title:
			'Testing Express applications. Working with Mocha and Chai. Practicing application deployment on platforms like Heroku and DigitalOcean.',
	},
	{
		title:
			'Основы ES2015. Основы React.js. Понятие Виртуальный DOM. React state. React Props. Реакт-элемент. Построение компонентов на JSX. Webpack + Babel.',
	},
	{
		title:
			'Жизненный цикл компонентов. Иерархия компонентов. Состояние компонентов. Сборщик приложений Webpack. React Mixins. React Pure Render. Создание компонентов с помощью ES6 классов. Higher Order Components. Functional Components. Знакомство с Redux.',
	},
	{
		title: 'Middleware в Redux. Redux dev tools. Архитектура React / Redux приложений. Асинхронные actions в Redux. ',
	},
	{
		title:
			'React Router. React Router Hooks. Работа с навигацией в приложении, ссылки и переходы по странице, авторизация пользователя. Интеграция React Router и Redux. Flux. Обзор и структура.',
	},
	{
		title:
			'Работа с иммутабельными данными в приложении. Библиотека ImmutableJS от Facebook. Тестирование приложения. Написание unit-тестов для функций, reducers, actions и компонентов. Enzyme.',
	},
	{
		title: 'Селекторы, нормализация кода. Работа с React Performance. Архитектура приложений на React.',
	},
	{
		title:
			'Установка Node.js. Запуск первой программы. Система модулей. Разбор основных модулей: Path, File System, Readline и др. Знакомство с менеджером пакетов - NPM.',
	},
	{
		title:
			'Асинхронные и синхронные запросы. Особенности работы с Event Loop. Потоки в Node.JS. Node.js как веб-сервер. Работа с файлами, модуль fs. Фреймворк Koa.JS. Конфигурация через модуль config.',
	},
	{
		title:
			'Способы работы с асинхронным кодом. Модуль EventEmitter. Промисы (promises). Async/Await. Работа с модулем Step. Создание собственных событий.',
	},
	{
		title:
			'MVC-фреймворк Express.js. Шаблонизация с помощью Pug или Handlebars. Работа с cookie. Обработка ошибок. Сессия, работа с посетителями. Работа с базой данных Mongo DB в связке с Mongoose. Middleware.',
	},
	{
		title:
			'Библиотека Socket.IO. Реализация простого часа с помощью Socket.IO и Express.js. Авторизация с помощью Passport.JS.',
	},
	{
		title:
			'Тестирование Express приложения. Работа с Mocha и Chai. Практикуем развертывание приложения на примере известных хостингов (Heroku, DigitalOcean). ',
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
					accent='Fullstack Developer do?'
					description={`A Fullstack developer is a programmer who builds websites and applications from scratch. Every website has a front-end – the interface, the visible part users interact with – and a back-end – the program code, internal logic, and structure, its server side. A Fullstack specialist combines the skills to develop both parts. \n\n Such specialists are versatile. Companies, especially startups or private clients, often seek to hire one person for all development tasks. Fullstack specialists are among the most in-demand in the labor market, and their work is highly compensated.`}
					img='/courses/web/java-script-full-stack/description.svg'
				/>

				<section className={styles.block_photos}>
					<div className={styles.photos_top}>
						<div className={styles.photos_item}>
							<div className={styles.photos_image}>
								<Image
									src='/courses/web/java-script-full-stack/photos/1.svg'
									alt='Image'
									width={284}
									height={284}
									className={styles.photos_img}
								/>
							</div>
							<p>Develops and adapts pages using HTML and CSS</p>
						</div>
						<div className={styles.photos_item}>
							<div className={styles.photos_image}>
								<Image
									src='/courses/web/java-script-full-stack/photos/2.svg'
									alt='Image'
									width={284}
									height={284}
									className={styles.photos_img}
								/>
							</div>
							<p>Creates user interfaces using Vue or React.js</p>
						</div>
					</div>

					<div className={styles.photos_bottom}>
						<div className={styles.photos_item_bottom}>
							<p>Brings websites to life with JavaScript</p>
							<div className={styles.photos_image}>
								<Image
									src='/courses/web/java-script-full-stack/photos/3.svg'
									alt='Image'
									width={284}
									height={284}
									className={styles.photos_img}
								/>
							</div>
						</div>
						<div className={styles.photos_item_bottom}>
							<p>Writes the entire backend on Node.js</p>
							<div className={styles.photos_image}>
								<Image
									src='/courses/web/java-script-full-stack/photos/4.svg'
									alt='Image'
									width={284}
									height={284}
									className={styles.photos_img}
								/>
							</div>
						</div>
					</div>
				</section>

				<Sallary min={50000} max={290000} />

				<Suitable items={suitable} title='course?' accent='Who is this' />

				<FinalProject
					img='/courses/web/java-script-full-stack/finalProject.svg'
					title='Responsive, cross-browser online store website'
					description='In the process of working on the project, you will learn to:'
					list={[
						'Write clean JavaScript code',
						'Develop website layouts using HTML&CSS',
						'Build the client side of the site – Front-end',
						'Test the finished project',
						'Deploy the website to hosting',
					]}
				/>

				<Instruments instrument={instruments} />

				<Learning items={learning} />

				<GetLessonBlock course={course.title} />

				<Programm mounth={course.duration} programs={programs} />

				<Certificate img='/courses/web/java-script-full-stack/certificate.svg' />

				<Work company_title='Fullstack Developers' />

				<FormatLearning />

				<EasyUm />

				<Metodist
					img='voggaev.svg'
					course={course.title}
					name='Vladlen Vozhzhaev. Professional multi-language web developer. 10+ years of development experience.'
					description='Head of the AC Soft division at the Bauman Moscow State Technical University Creative Industries Center. Author of an HTML textbook. Developer of a domestic form builder.'
				/>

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
