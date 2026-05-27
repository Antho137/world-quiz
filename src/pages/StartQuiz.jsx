import { useState } from 'react';
import { Link } from 'react-router-dom';

const StartQuiz = () => {
	const [startQuiz, setStartQuiz] = useState(true);
	
    const quizStart = () => {
	    setStartQuiz(startQuiz);
    };

	return (
		<div>
			<div className='bg-blue-900 min-w-80 sm:w-140 min-h-50 p-5 text-white text-center flex flex-col justify-center gap-5 mx-auto mt-10 rounded-md'>
				<h2 className="text-2xl mb-2">About the Quiz</h2>
                <p>You have 10 questions to answer in 50 seconds!</p>
				<button
					onClick={quizStart}
					className='w-40 bg-blue-600 text-md px-4 pt-1 pb-2 mx-auto my-5 rounded-sm'
				>
					<Link to='/quiz'>
					    Start Quiz
					</Link>
				</button>
			</div>
		</div>
	)
}

export default StartQuiz;
