export interface Question {
	id: number;
	text: string;
	description: string;
	options: { value: string; label: string }[];
	points: Record<string, number>;
	multiple?: boolean;
}

export const questions: Question[] = [
	{
		id: 1,
		text: 'What is the primary and fundamental goal of software testing?',
		description: 'Choose one correct answer option',
		options: [
			{ value: 'a', label: 'Prove that the program contains no errors' },
			{ value: 'b', label: 'Find as many defects as possible' },
			{ value: 'c', label: 'Provide confidence in product quality by assessing its compliance with requirements' },
			{ value: 'd', label: 'Fully automate the verification process' },
		],
		points: { a: 0, b: 0, c: 1, d: 0 },
		multiple: false,
	},
	{
		id: 2,
		text: 'What is a "Test Case" in the classical sense?',
		description: 'Choose one correct answer option',
		options: [
			{ value: 'a', label: 'Any action performed by a tester to verify a program. ' },
			{
				value: 'b',
				label:
					'A formalized set of input data, execution conditions, and expected results created to verify a specific function or part of it.',
			},
			{ value: 'c', label: 'A document describing the overall testing strategy for a project.' },
			{ value: 'd', label: 'An automated script to perform checks.' },
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 3,
		text: 'Which of the following types of testing BELONGS to non-functional testing?',
		description: 'Choose one correct answer option',
		options: [
			{ value: 'a', label: 'User Interface (UI) testing' },
			{
				value: 'b',
				label: 'API testing',
			},
			{ value: 'c', label: 'Performance testing' },
			{ value: 'd', label: 'Business process-based testing' },
		],
		points: { a: 0, b: 0, c: 1, d: 0 },
		multiple: false,
	},
	{
		id: 4,
		text: 'Which of the following is an ADVANTAGE of black box testing over white box testing?',
		description: 'Choose one correct answer option',
		options: [
			{ value: 'a', label: 'Allows finding more defects in a specific code module.' },
			{
				value: 'b',
				label: 'Requires deep knowledge of the program\'s internal structure and algorithms.',
			},
			{ value: 'c', label: 'Allows simulating real user behavior regardless of the implementation.' },
			{ value: 'd', label: 'Allows achieving 100% code coverage.' },
		],
		points: { a: 0, b: 0, c: 1, d: 0 },
		multiple: false,
	},
	{
		id: 5,
		text: 'At which of the following testing levels is the primary goal to verify interaction between integrated modules or systems?',
		description: 'Choose one correct answer option',
		options: [
			{ value: 'a', label: 'Unit Testing' },
			{
				value: 'b',
				label: 'Integration Testing',
			},
			{ value: 'c', label: 'System Testing' },
			{ value: 'd', label: 'Acceptance Testing' },
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 6,
		text: 'Which of the following tests is MOST likely to be classified as a positive test case?',
		description: 'Choose one correct answer option',
		options: [
			{ value: 'a', label: 'Entering letters in a field intended only for numbers' },
			{
				value: 'b',
				label: 'Attempting to submit a form while leaving a required field empty',
			},
			{ value: 'c', label: 'Attempting to upload a file 10 times larger than the maximum allowed size' },
			{
				value: 'd',
				label: 'Entering a valid phone number in the corresponding field according to the format specified in the requirements',
			},
		],
		points: { a: 0, b: 0, c: 0, d: 1 },
		multiple: false,
	},
	{
		id: 7,
		text: 'What is "Verification" in the context of the software lifecycle?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label:
					'The process of evaluating whether we are building the product correctly (whether the product meets technical specifications and plans)',
			},
			{
				value: 'b',
				label: 'The process of evaluating whether we are building the right product (whether it meets user and business needs)',
			},
			{ value: 'c', label: 'Final product demonstration to the customer before release' },
			{
				value: 'd',
				label: 'The process of fixing defects found in the released version of the product',
			},
		],
		points: { a: 1, b: 0, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 8,
		text: 'Which artifact is the PRIMARY source of information for a tester when creating test cases during the functional testing phase?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'User Stories or Functional Requirements',
			},
			{
				value: 'b',
				label: 'Database Schema',
			},
			{ value: 'c', label: 'Developer logs' },
			{
				value: 'd',
				label: 'System architecture documentation',
			},
		],
		points: { a: 1, b: 0, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 9,
		text: 'Which of the following test design techniques belongs to the "Black Box" category and does NOT require knowledge of internal code?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'Control Flow Testing',
			},
			{
				value: 'b',
				label: 'Boundary Value Analysis',
			},
			{ value: 'c', label: 'Data Flow Testing' },
			{
				value: 'd',
				label: 'Condition Coverage',
			},
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 10,
		text: 'What is defect "Reproducibility" in a bug report?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'The number of times a defect needs to be reopened',
			},
			{
				value: 'b',
				label: 'The ability to consistently recreate a defect by performing the same steps under the same conditions',
			},
			{ value: 'c', label: 'The probability that this defect will be encountered by other users' },
			{
				value: 'd',
				label: 'The ease of its correction by the developer',
			},
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 11,
		text: 'What type of testing is conducted to evaluate how easy it is for a beginner to learn to use the system and how effectively experienced users can work with it?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'Performance Testing.',
			},
			{
				value: 'b',
				label: 'Security Testing',
			},
			{ value: 'c', label: 'Usability Testing' },
			{
				value: 'd',
				label: 'Regression Testing',
			},
		],
		points: { a: 0, b: 0, c: 1, d: 0 },
		multiple: false,
	},
	{
		id: 12,
		text: 'Which group of status codes indicates that the error is on the server side?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: '2xx',
			},
			{
				value: 'b',
				label: '3xx',
			},
			{ value: 'c', label: '4xx' },
			{
				value: 'd',
				label: '5xx',
			},
		],
		points: { a: 0, b: 0, c: 0, d: 1 },
		multiple: false,
	},
	{
		id: 13,
		text: 'Which of the following BEST describes the goal of Regression Testing?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'Verifying new functionality before its release',
			},
			{
				value: 'b',
				label:
					'Ensuring that code changes (new functionality, fixes) did not break existing working functionality.',
			},
			{ value: 'c', label: 'Performance testing under maximum load.' },
			{
				value: 'd',
				label: 'Finding defects in a new module before its integration with the main system',
			},
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 14,
		text: 'What is the primary task of a tester during the "Product Analysis" (or "Requirement Analysis") phase in the testing lifecycle?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'Writing automated scripts',
			},
			{
				value: 'b',
				label: 'Composing detailed defect reports',
			},
			{
				value: 'c',
				label:
					'Critical analysis of requirements and other documents for completeness, consistency, and testability, and identifying potential issues before implementation begins',
			},
			{
				value: 'd',
				label: 'Direct execution of test cases on finished code',
			},
		],
		points: { a: 0, b: 0, c: 1, d: 0 },
		multiple: false,
	},
	{
		id: 15,
		text: 'Which of the following is a DIRECT example of a non-functional requirement to be verified during the testing process?',
		description: 'Choose one correct answer option',
		options: [
			{
				value: 'a',
				label: 'User can add an item to the cart.',
			},
			{
				value: 'b',
				label: 'The system must process at least 1000 transactions per second under normal load',
			},
			{
				value: 'c',
				label: 'When the "Save" button is clicked, form data is written to the database',
			},
			{
				value: 'd',
				label: 'The main page must contain the company logo, a search bar, and a category menu',
			},
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 16,
		text: 'Select ALL correct statements about "Static Testing".',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label: 'It is performed without launching the program code',
			},
			{
				value: 'b',
				label:
					'It can be conducted on artifacts such as requirements, specifications, interface mockups, and source code',
			},
			{
				value: 'c',
				label: 'Its main goal is to find defects early when the cost of fixing them is minimal',
			},
			{
				value: 'd',
				label: 'Automatic execution of unit tests is an example of static testing',
			},
		],
		points: { a: 1, b: 1, c: 1, d: 0 },
		multiple: true,
	},
	{
		id: 17,
		text: 'Which of the following factors can be a valid reason for IMPLEMENTING test automation in a project?',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label: 'The desire to fully replace manual testers to reduce costs',
			},
			{
				value: 'b',
				label: 'The need to perform the same regression checks very frequently (e.g., daily)',
			},
			{
				value: 'c',
				label: 'The presence of stable, well-described, and business-critical functional scenarios',
			},
			{
				value: 'd',
				label: 'The need to conduct load testing that is impossible to perform manually',
			},
		],
		points: { a: 0, b: 1, c: 1, d: 1 },
		multiple: true,
	},
	{
		id: 18,
		text: 'Which of the following scenarios are CORRECT goals for API (Application Programming Interface) testing?',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label: 'Verify that the web interface displays correctly on a mobile device',
			},
			{
				value: 'b',
				label:
					'Ensure that the endpoint /api/v1/users returns the correct HTTP status 401 when requested without an authorization token',
			},
			{
				value: 'c',
				label:
					'Verify that the JSON response body structure from /api/v1/products matches the documentation (Swagger/OpenAPI)',
			},
			{
				value: 'd',
				label: 'Check the image loading speed on the main page of the site',
			},
		],
		points: { a: 0, b: 1, c: 1, d: 0 },
		multiple: true,
	},
	{
		id: 19,
		text: 'When testing a RESTful API, which of the following HTTP methods are used to change data on the server?',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label: 'POST',
			},
			{
				value: 'b',
				label: 'PUT',
			},
			{
				value: 'c',
				label: 'GET',
			},
			{
				value: 'd',
				label: 'PATCH',
			},
		],
		points: { a: 1, b: 1, c: 0, d: 1 },
		multiple: true,
	},
	{
		id: 20,
		text: 'Which of the following statements about HTTP statuses are CORRECT?',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label: '2xx codes (e.g., 200 OK, 201 Created) mean successful request execution',
			},
			{
				value: 'b',
				label:
					'Code 400 Bad Request means that an internal error occurred on the server unrelated to the client\'s request',
			},
			{
				value: 'c',
				label:
					'Code 404 Not Found means the server cannot find the requested resource (e.g., a non-existent URL)',
			},
			{
				value: 'd',
				label:
					'Code 500 Internal Server Error is an indicator of a client-side error, such as an invalid JSON format in the request body',
			},
		],
		points: { a: 1, b: 0, c: 1, d: 0 },
		multiple: true,
	},
	{
		id: 21,
		text: 'You\'re testing the method GET /api/orders?status=completed&from_date=2025-01-01. The documentation says: "If there are no orders for the specified period, an empty array and status 200 are returned." When testing with data not in the DB, you receive the response: {"error": "Invalid date format"}, status 400.',
		description:
			'Your next two most logical actions in the correct sequence are: \n 1. File a bug "Incorrect handling of missing data". 2. Check that the from_date parameter is passed in the correct format specified in the documentation (YYYY-MM-DD). 3. Clarify with the developer or double-check the documentation whether the endpoint should return error 400 under any conditions at all. 4. Check if any order with a date later than 2025-01-01 exists in the database.',
		options: [
			{
				value: 'a',
				label: 'First 2, then 3',
			},
			{
				value: 'b',
				label: 'First 4, then 1',
			},
			{
				value: 'c',
				label: 'First 1, then 2',
			},
			{
				value: 'd',
				label: 'First 3, then 2',
			},
		],
		points: { a: 1, b: 0, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 22,
		text: 'Which of the following statements about debugging and testing in the context of a tester\'s work are CORRECT?',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label:
					'The tester\'s task is to provide the developer with the most detailed logs possible and point to the exact line of code with the error to speed up the debugging process',
			},
			{
				value: 'b',
				label:
					'A good bug report with clear reproduction steps, request/response logs, and environment description is a vital contribution by the tester to the debugging process',
			},
			{
				value: 'c',
				label:
					'If a tester, while investigating a complex defect, puts forward a reasoned hypothesis about a possible cause (e.g., "the problem might be in caching at the DB level"), it\'s valuable even if the hypothesis turns out to be wrong',
			},
			{
				value: 'd',
				label: 'Debugging is exclusively the developer\'s task, and the tester should not spend time on it',
			},
		],
		points: { a: 0, b: 1, c: 1, d: 0 },
		multiple: true,
	},
	{
		id: 23,
		text: 'The team is moving to a microservice architecture. Which of the following testing tasks become MUCH MORE CRITICAL compared to a monolithic architecture?',
		description: 'Select all correct answer options',
		options: [
			{
				value: 'a',
				label: 'Testing integration between services (Inter-service communication)',
			},
			{
				value: 'b',
				label: 'Verifying data consistency in distributed transactions',
			},
			{
				value: 'c',
				label: 'Unit testing of individual functions within a service',
			},
			{
				value: 'd',
				label:
					'Testing for fault tolerance and resilience to unavailability of dependent services (Resilience testing)',
			},
			{
				value: 'e',
				label: 'Testing user interface (UI) responsiveness',
			},
		],
		points: { a: 1, b: 1, c: 0, d: 1, e: 0 },
		multiple: true,
	},
	{
		id: 24,
		text: 'Which query will most accurately find the last added record if the id field is auto-incrementing?',
		description:
			'The tester needs to verify that a new user was actually added to the users table after successful registration. The table has the fields: id, username, email, created_at',
		options: [
			{
				value: 'a',
				label: 'SELECT * FROM users WHERE id = (SELECT MAX(id) FROM users)',
			},
			{
				value: 'b',
				label: 'SELECT * FROM users ORDER BY created_at LIMIT 1',
			},
			{
				value: 'c',
				label: 'SELECT * FROM users WHERE created_at = TODAY()',
			},
			{
				value: 'd',
				label: 'SELECT LAST(*) FROM users',
			},
		],
		points: { a: 1, b: 0, c: 0, d: 0 },
		multiple: false,
	},
	{
		id: 25,
		text: 'What type of regression testing would be MOST appropriate and effective in this situation?',
		description:
			'In a sprint, the team is working on a feature that changes the discount calculation logic. The changes affect 3 modules: Cart, Discount, and Order. Additionally, a critical bug was fixed in the Payment module.',
		options: [
			{
				value: 'a',
				label: 'Full regression — repeating all project tests',
			},
			{
				value: 'b',
				label:
					'Partial/Scoped regression — testing the changed modules (Cart, Discount, Order) and modules they directly integrate with, as well as verifying the fix in Payment',
			},
			{
				value: 'c',
				label:
					'New feature regression — testing only the new discount logic',
			},
			{
				value: 'd',
				label: 'Bug fix regression — testing only the Payment module',
			},
		],
		points: { a: 0, b: 1, c: 0, d: 0 },
		multiple: true,
	},
];
