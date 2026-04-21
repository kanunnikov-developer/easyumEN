'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import styles from './styles.module.css';
import { questions } from '../lib/questions'; // ← your questions
import { submitTestForm } from '../lib/action'; // ← server action

export default function TestForm() {
	const [step, setStep] = useState(1);
	const [answers, setAnswers] = useState<Record<number, string>>({});

	// State for the final step
	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');

	// Errors and state after submission
	const [serverState, setServerState] = useState<{
		error: string | null;
		fieldErrors?: { name?: string; phone?: string };
		success: boolean;
	}>({
		error: null,
		success: false,
		fieldErrors: { name: '', phone: '' },
	});

	const currentQuestion = questions[step - 1];
	const isQuestionStep = step <= questions.length;
	const isFinalFormStep = step === questions.length + 1;
	const isResultStep = step === questions.length + 2;

	const handleSelect = (value: string) => {
		setAnswers((prev) => ({
			...prev,
			[currentQuestion.id]: value,
		}));

		// Option A: auto-transition after selection (popular in quizzes)
		setTimeout(() => {
			if (step < questions.length) {
				setStep(step + 1);
			} else {
				setStep(questions.length + 1);
			}
		}, 280);

		// Option B: leave "Next" button — then comment out the setTimeout above
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();

		const formData = new FormData();
		formData.append('name', name.trim());
		formData.append('phone', phone.trim());
		formData.append('answers', JSON.stringify(answers));

		const result = await submitTestForm({ error: null, success: false }, formData);
		setServerState(result);

		if (result.success) {
			setStep(questions.length + 2);
		}
	};

	const progress = Math.round(((step - 1) / (questions.length + 1)) * 100); // +1 to account for the final step

	return (
		<div className={styles.wrapper}>
			<div className={styles.card}>
				<div className={styles.progressBar}>
					<div className={styles.progressFill} style={{ width: `${progress}%` }} />
				</div>

				{isQuestionStep && currentQuestion && (
					<motion.div
						key={step}
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -40 }}
						transition={{ duration: 0.3 }}
						className={styles.grid}
					>
						<div className={styles.left}>
							<h2 className={styles.question}>{currentQuestion.text}</h2>
							<p className={styles.description}>{currentQuestion.description}</p>
							<div className={styles.stepInfo}>
								Step {step} of {questions.length}
							</div>
						</div>

						<div className={styles.right}>
							<div className={styles.options}>
								{currentQuestion.options.map((opt) => (
									<button
										key={opt.value}
										type='button'
										onClick={() => handleSelect(opt.value)}
										className={`${styles.option} ${
											answers[currentQuestion.id] === opt.value ? styles.optionSelected : ''
										}`}
									>
										{opt.label}
									</button>
								))}
							</div>

							<div className={styles.buttons}>
								<button
									type='button'
									onClick={() => setStep((p) => Math.max(1, p - 1))}
									disabled={step === 1}
									className={`${styles.btn} ${step === 1 ? styles.btnDisabled : ''}`}
								>
									Back
								</button>

								<button
									type='button'
									disabled={!answers[currentQuestion.id]}
									onClick={() => setStep(step < questions.length ? step + 1 : questions.length + 1)}
									className={`${styles.btn} ${styles.btnPrimary} ${!answers[currentQuestion.id] ? styles.btnDisabled : ''}`}
								>
									Next
								</button>
							</div>
						</div>
					</motion.div>
				)}

				{isFinalFormStep && (
					<motion.div
						key='final'
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.35 }}
						className={styles.grid}
					>
						<div className={styles.left}>
							<h2 className={styles.question}>Last step</h2>
							<p className={styles.description}>Enter your name and phone to get a personal recommendation</p>
							<div className={styles.stepInfo}>
								Step {step} of {questions.length + 1}
							</div>
						</div>

						<div className={styles.right}>
							<form onSubmit={handleSubmit} className={styles.form}>
								<input
									type='text'
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder='Your name'
									className={styles.input}
									autoFocus
								/>
								{serverState.fieldErrors?.name && <p className={styles.error}>{serverState.fieldErrors.name}</p>}

								<input
									type='tel'
									value={phone}
									onChange={(e) => setPhone(e.target.value)}
									placeholder='Phone'
									className={styles.input}
								/>
								{serverState.fieldErrors?.phone && <p className={styles.error}>{serverState.fieldErrors.phone}</p>}

								<div className={styles.buttons}>
									<button type='button' onClick={() => setStep(step - 1)} className={styles.btn}>
										Back
									</button>
									<button type='submit' className={`${styles.btn} ${styles.btnPrimary}`}>
										Get result
									</button>
								</div>
							</form>
						</div>
					</motion.div>
				)}

				{isResultStep && (
					<motion.div
						key='result'
						initial={{ opacity: 0, scale: 0.92 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.4 }}
						className={styles.result}
					>
						{(() => {
							if ((answers[1] === 'a' || answers[1] === 'b' || answers[1] === 'c') && answers[3] === 'a') {
								return (
									<div className={styles.resultDescription}>
										<h3>Frontend Developer</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/web-development/html-css-moskow' className='accent'>
												Website Layout on HTML and CSS - 2 months
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to lay out landing pages, multi-page sites, online stores, and
											mobile applications. Master HTML & CSS from scratch to a Junior level. You will be able to start
											freelancing in 2 months and continue developing in web development on the Front-end or Full-Stack
											course.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/web-development/javascript-front-end' className='accent'>
												JavaScript Frontend Development
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Master the profession from scratch and be ready for your first job in just
											5 months. Learn how to create cool interfaces for websites and applications in JavaScript. Fill
											your portfolio with 3 projects and compete for positions with practitioners.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if ((answers[1] === 'a' || answers[1] === 'b' || answers[1] === 'c') && answers[3] === 'b') {
								return (
									<div className={styles.resultDescription}>
										<h3>Mobile Developer</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/mobile-development/java-android' className='accent'>
												Android Developer (Java & Kotlin)
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to create applications for Android in Java and Kotlin. Build an
											attractive portfolio of 4 projects, solve real Junior developer tasks, and prepare for employment in
											an IT company.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/mobile-development/mobiledev-ios' className='accent'>
												iOS Developer from scratch
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to create applications for Apple devices in the Swift
											programming language. Create your first application directly in class. Fill your portfolio, create
											 a resume, and be fully ready for an iOS developer position in Swift.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if ((answers[1] === 'a' || answers[1] === 'b' || answers[1] === 'c') && answers[3] === 'c') {
								return (
									<div className={styles.resultDescription}>
										<h3>Backend Developer</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/programming/php-junior' className='accent'>
												PHP: Back-end Development Training
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Master the most popular language that forms the basis of most websites on
											the internet. Add your first business applications and a commercial website to your portfolio.
											Learn how to maintain websites and applications in PHP, which will make you a sought-after
											specialist after the course.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/programming/c-plus-plus' className='accent'>
												C++ Developer
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Study one of the most versatile languages in the world and gain
											fundamental programming knowledge. You will be able to participate in the development of complex
											high-load software - from video games and smart gadgets to banking products and unmanned drones. In
											4 months, master Junior C++ developer tools and build projects for your portfolio.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/programming/java-junior' className='accent'>
												Java Junior Web Developer
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Master the profession from scratch in 5.5 months. Fill your portfolio with
											powerful projects while still studying. Study Java classics and modern features (Spring, lambda
											expressions, Stream API, microservices).
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[1] === 'd' && answers[2] === 'a') {
								return (
									<div className={styles.resultDescription}>
										<h3>Tester</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/testing/testing-qa' className='accent'>
												Software Tester from scratch
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Master everything necessary for a Junior Tester position in practice. Find
											your first bugs and create a bug report directly in class.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/testing/qa-avtomation' className='accent'>
												QA Automation Testing (Java)
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to test applications from scratch. Write your first autotests
											using Java and Selenium directly in class. Master current technologies: Jenkins, Selenide, Cucumber,
											CI\CD, Rest-Assured.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/testing/qa-pro' className='accent'>
												Software Testing (PRO Version)
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> An in-depth course in manual and automated testing. Study advanced
											testing methodologies, learn how to create effective and comprehensive test cases. You will be able
											to automate manual test cases in Java using Selenium. Gain practical experience and be ready for
											employment in just 3 months.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[1] === 'd' && answers[2] === 'b') {
								return (
									<div className={styles.resultDescription}>
										<h3>Designer</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/design/design-dlya-nachinayshih' className='accent'>
												Design Fundamentals
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to work in popular graphic editors: Photoshop, Illustrator,
											Figma, and After Effects. Prepare for training in specialized design courses – graphic, web, motion
											design, and others.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/design/graphic-designer' className='accent'>
												Graphic Design
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to create creative visuals that businesses need. Gain practical
											experience from day one. Build an impressive portfolio of sought-after work - from advertising
											banners to brand identity.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/design/web-design-ui-ux' className='accent'>
												UX/UI Web Design
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to design user-friendly and creative websites in practice,
											applying modern web design technologies. Master necessary skills and tools, build a cool portfolio.
											You will be able to design websites and mobile applications from scratch and apply for a Junior
											position.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[1] === 'd' && answers[2] === 'c') {
								return (
									<div className={styles.resultDescription}>
										<h3>Marketer</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/marketing/reklama-ppc' className='accent'>
												Contextual Advertising
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to set up, launch, and analyze advertising campaigns in Yandex.
											Master the main tools of a contextual advertising specialist and develop a project for your
											portfolio. In just 2 months, you will be fully ready for work in the specialty.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/marketing/reklama-vkontakte-telegram' className='accent'>
												Targeted Advertising
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to set up effective targeted advertising on social networks.
											Master all platforms available in 2025 and launch your first advertising campaigns with a real
											budget. Format your first large case in your portfolio and be ready to take orders in just 1.5
											months.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[1] === 'd' && answers[2] === 'd') {
								return (
									<div className={styles.resultDescription}>
										<h3>Project Management</h3>
										<br />
										<b>
											<p>🚀 PERSONALIZED LEARNING PATH FROM OUR SCHOOL:</p>
										</b>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/other/pm-kurs' className='accent'>
												IT Project Management
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Learn how to manage an IT project from prioritizing tasks to communicating
											with clients and creating documentation. Master the key tools of a project manager, hard and soft
											skills. You can earn as much as developers without programming skills.
										</p>
										<br />
										<b>
											Course:{' '}
											<a href='/courses/other/manager-marketplace' className='accent'>
												Marketplace Manager
											</a>
										</b>
										<br />
										<br />
										<p>
											<b>What you will get:</b> Study the basics of working with the largest marketplaces, including
											Wildberries, Ozon, Yandex Market, AliExpress, and SberMegaMarket. Learn how to correctly design
											product cards, master the basic principles of their promotion and analysis of effectiveness on
											platforms. This knowledge will allow you to start earning online or open your own online business.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							return <p>Level not determined, please try again</p>;
						})()}
						<button
							onClick={() => {
								setStep(1);
								setAnswers({});
								setName('');
								setPhone('');
								setServerState({ error: null, success: false });
							}}
							className={`${styles.btn} ${styles.btnPrimary}`}
						>
							Restart
						</button>
					</motion.div>
				)}
			</div>
		</div>
	);
}
