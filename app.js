// Quiz Application JavaScript

// Quiz Data - 30 questions on Column Chromatography
const quizData = [
    {
        question: "What is the fundamental principle behind column chromatography separation?",
        options: [
            "Differential solubility of compounds in the mobile phase",
            "Differential distribution of compounds between stationary and mobile phases",
            "Differential volatility of compounds at different temperatures",
            "Differential ionization of compounds in electric field"
        ],
        correct: "B",
        explanation: "Column chromatography works on the principle of differential distribution (partition) of sample components between the stationary phase and mobile phase. Components with different affinities for the stationary phase will move at different rates, leading to separation. This is fundamental to all chromatographic techniques."
    },
    {
        question: "In normal phase chromatography, which type of stationary phase is typically used?",
        options: [
            "Nonpolar stationary phase with polar mobile phase",
            "Polar stationary phase with nonpolar mobile phase",
            "Polar stationary phase with polar mobile phase",
            "Nonpolar stationary phase with nonpolar mobile phase"
        ],
        correct: "B",
        explanation: "Normal phase chromatography uses a polar stationary phase (like silica gel) with a nonpolar or less polar mobile phase (like hexane, chloroform). Polar compounds are retained longer as they interact more strongly with the polar stationary phase. This is the traditional or 'normal' configuration."
    },
    {
        question: "What is the primary advantage of reverse phase chromatography over normal phase?",
        options: [
            "Better separation of polar compounds",
            "Compatibility with aqueous mobile phases and biological samples",
            "Lower cost of stationary phase materials",
            "Faster analysis times for all compound types"
        ],
        correct: "B",
        explanation: "Reverse phase chromatography uses nonpolar stationary phases (like C18-bonded silica) with polar mobile phases (water-based). This makes it highly compatible with aqueous biological samples and allows direct injection of physiological samples without extensive sample preparation, making it ideal for pharmaceutical and biological analysis."
    },
    {
        question: "Which parameter is most critical for optimizing resolution in column chromatography?",
        options: [
            "Column temperature only",
            "Flow rate only",
            "Selectivity (α), efficiency (N), and retention (k')",
            "Sample concentration only"
        ],
        correct: "C",
        explanation: "Resolution (Rs) depends on three fundamental parameters: selectivity (α) - how different compounds interact differently with phases, efficiency (N) - related to peak sharpness and column performance, and retention factor (k') - how long compounds are retained. The equation Rs = (√N/4) × (α-1)/α × k'/(1+k') shows all three contribute to separation quality."
    },
    {
        question: "What is the most common cause of peak tailing in column chromatography?",
        options: [
            "Too high flow rate",
            "Column overload",
            "Presence of free silanol groups on the stationary phase",
            "Incorrect mobile phase pH"
        ],
        correct: "C",
        explanation: "Peak tailing is primarily caused by free silanol groups on silica-based stationary phases that create secondary interactions with basic compounds. These unreacted silanol groups (-Si-OH) can interact with amino groups in drugs through hydrogen bonding or ionic interactions, causing asymmetric peaks. End-capping or using buffered mobile phases can minimize this effect."
    },
    {
        question: "In size exclusion chromatography, which molecules elute first?",
        options: [
            "Smallest molecules",
            "Most polar molecules",
            "Largest molecules",
            "Most hydrophobic molecules"
        ],
        correct: "C",
        explanation: "In size exclusion chromatography (SEC), larger molecules elute first because they cannot enter the pores of the stationary phase and thus travel through the column faster via the interparticle volume. Smaller molecules can penetrate the pores and take longer paths, eluting later. This separation is based purely on molecular size, not chemical interactions."
    },
    {
        question: "What is the primary mechanism of separation in ion exchange chromatography?",
        options: [
            "Hydrophobic interactions",
            "Electrostatic interactions between charged analytes and oppositely charged stationary phase",
            "Hydrogen bonding",
            "Van der Waals forces"
        ],
        correct: "B",
        explanation: "Ion exchange chromatography separates based on electrostatic interactions between charged analytes and oppositely charged functional groups on the stationary phase. Cation exchange uses negatively charged groups (like sulfonate) to retain positively charged analytes, while anion exchange uses positively charged groups (like quaternary ammonium) to retain negatively charged analytes."
    },
    {
        question: "Which mobile phase modifier is most commonly used to improve peak symmetry for basic drugs in reverse phase HPLC?",
        options: [
            "Methanol",
            "Acetonitrile",
            "Triethylamine or other amine modifiers",
            "Phosphoric acid"
        ],
        correct: "C",
        explanation: "Triethylamine and other amine modifiers are added to mobile phases to improve peak symmetry for basic drugs. These modifiers compete with basic analytes for interaction with residual silanol groups, reducing peak tailing. They act as 'silanol blockers' by forming ion pairs or competing for binding sites that cause secondary interactions."
    },
    {
        question: "What is the van Deemter equation used to describe in column chromatography?",
        options: [
            "Relationship between retention time and mobile phase composition",
            "Relationship between peak area and concentration",
            "Relationship between plate height (H) and linear velocity (u)",
            "Relationship between resolution and selectivity"
        ],
        correct: "C",
        explanation: "The van Deemter equation (H = A + B/u + Cu) describes how plate height (H, related to column efficiency) varies with linear velocity (u). Term A represents eddy diffusion, B/u represents longitudinal diffusion, and Cu represents mass transfer effects. This equation helps optimize flow rate for maximum efficiency."
    },
    {
        question: "In pharmaceutical analysis, what is the primary purpose of using gradient elution?",
        options: [
            "To reduce analysis time only",
            "To separate compounds with widely different polarities in a single run",
            "To increase detector sensitivity",
            "To reduce mobile phase consumption"
        ],
        correct: "B",
        explanation: "Gradient elution changes mobile phase composition during the run, typically increasing organic solvent concentration in reverse phase HPLC. This allows separation of compounds with widely different retention characteristics in one analysis - polar compounds elute early with initial conditions while nonpolar compounds elute later as organic content increases."
    },
    {
        question: "What is the main advantage of using C18 bonded silica over unbonded silica gel?",
        options: [
            "Lower cost",
            "Higher surface area",
            "Reduced secondary interactions with polar compounds",
            "Better mechanical stability"
        ],
        correct: "C",
        explanation: "C18 bonded silica provides a hydrophobic surface that reduces unwanted secondary interactions between polar/basic analytes and residual silanol groups. The octadecylsilane chains create a nonpolar environment for reverse phase separations while masking reactive silanol groups that cause peak tailing and irreproducible retention."
    },
    {
        question: "Which detector is most universally applicable for pharmaceutical compounds in HPLC?",
        options: [
            "Fluorescence detector",
            "Electrochemical detector",
            "UV-Vis detector",
            "Refractive index detector"
        ],
        correct: "C",
        explanation: "UV-Vis detectors are most universally applicable for pharmaceutical compounds because most drugs contain aromatic rings or conjugated systems that absorb UV light. They offer good sensitivity, selectivity (wavelength selection), and are compatible with gradient elution. While not universal for all compounds, they cover the majority of pharmaceutical applications."
    },
    {
        question: "What is the typical particle size range for modern HPLC columns to achieve high efficiency?",
        options: [
            "10-20 μm",
            "5-10 μm",
            "1.7-5 μm",
            "20-40 μm"
        ],
        correct: "C",
        explanation: "Modern HPLC columns use 1.7-5 μm particles to achieve high efficiency. Smaller particles provide shorter diffusion paths, reducing the C-term (mass transfer) in the van Deemter equation and increasing the number of theoretical plates. Sub-2 μm particles are used in UHPLC systems for even higher efficiency but require higher pressures."
    },
    {
        question: "In method development, what is the first parameter typically optimized?",
        options: [
            "Flow rate",
            "Column temperature",
            "Mobile phase composition",
            "Injection volume"
        ],
        correct: "C",
        explanation: "Mobile phase composition is typically optimized first in method development because it has the greatest impact on selectivity and retention. The ratio of aqueous to organic phases, pH, and buffer selection determine the basic separation characteristics. Other parameters like flow rate and temperature are then fine-tuned to optimize resolution and analysis time."
    },
    {
        question: "What does the capacity factor (k') represent in chromatography?",
        options: [
            "Column loading capacity",
            "Ratio of time spent in stationary phase to time spent in mobile phase",
            "Maximum sample concentration that can be injected",
            "Column efficiency per unit length"
        ],
        correct: "B",
        explanation: "The capacity factor k' = (tR - t0)/t0, where tR is retention time and t0 is void time. It represents the ratio of time a compound spends interacting with the stationary phase to the time spent in the mobile phase. Values of 1-10 are typically optimal for good separation with reasonable analysis times."
    },
    {
        question: "Which type of column packing provides the highest efficiency?",
        options: [
            "Irregular particles",
            "Spherical particles with narrow size distribution",
            "Large particles (>10 μm)",
            "Porous layer beads"
        ],
        correct: "B",
        explanation: "Spherical particles with narrow size distribution provide the highest efficiency because they pack more uniformly, creating fewer void spaces and reducing eddy diffusion (A-term in van Deemter equation). The uniform packing results in more consistent flow paths and better mass transfer, leading to sharper peaks and higher plate counts."
    },
    {
        question: "What is the main purpose of using a guard column in HPLC?",
        options: [
            "To increase separation efficiency",
            "To protect the analytical column from contamination and extend its lifetime",
            "To increase detector sensitivity",
            "To reduce analysis time"
        ],
        correct: "B",
        explanation: "Guard columns contain the same stationary phase as the analytical column but are shorter and less expensive. They protect the main column by filtering out particulates, strongly retained impurities, and irreversibly adsorbed compounds that could degrade column performance. They can be replaced more economically than the analytical column."
    },
    {
        question: "In quantitative analysis, what is the most important factor for accurate results?",
        options: [
            "Using the highest sensitivity detector",
            "Maintaining consistent chromatographic conditions and using proper calibration standards",
            "Using the shortest possible column",
            "Using the highest flow rate possible"
        ],
        correct: "B",
        explanation: "Accurate quantitative analysis requires consistent chromatographic conditions (temperature, flow rate, mobile phase composition) and proper calibration with standards of known concentration. Detector response must be linear over the working range, and system suitability tests ensure reproducible conditions. Sensitivity is important but secondary to accuracy and precision."
    },
    {
        question: "What is the primary cause of baseline drift in HPLC analysis?",
        options: [
            "Column contamination",
            "Temperature fluctuations affecting detector or mobile phase properties",
            "Incorrect flow rate",
            "Wrong injection volume"
        ],
        correct: "B",
        explanation: "Baseline drift is primarily caused by temperature fluctuations that affect detector response (especially UV detectors) and mobile phase properties. Temperature changes can alter the refractive index of the mobile phase, affecting UV absorption, and can cause pump seal expansion/contraction leading to flow variations. Proper temperature control of detector and column compartments is essential."
    },
    {
        question: "Which technique is most effective for analyzing thermally labile pharmaceutical compounds?",
        options: [
            "Gas chromatography",
            "High temperature liquid chromatography",
            "Room temperature liquid chromatography with appropriate mobile phase",
            "Supercritical fluid chromatography"
        ],
        correct: "C",
        explanation: "Room temperature liquid chromatography is most suitable for thermally labile compounds because it avoids thermal decomposition that could occur with elevated temperatures. Mobile phase selection and pH optimization can provide adequate separation without heat. LC-MS is particularly valuable for such compounds as it provides both separation and identification without thermal stress."
    },
    {
        question: "What is the main disadvantage of using very fine particles (sub-2 μm) in HPLC columns?",
        options: [
            "Reduced separation efficiency",
            "Higher back pressure requiring specialized equipment",
            "Lower surface area for interaction",
            "Increased peak tailing"
        ],
        correct: "B",
        explanation: "Sub-2 μm particles create very high back pressures (>600 bar) that require UHPLC systems with specialized pumps, injectors, and connectors designed for high pressure operation. While they provide excellent efficiency, the infrastructure cost and complexity increase significantly compared to conventional HPLC systems using 3-5 μm particles."
    },
    {
        question: "In pharmaceutical stability studies, which chromatographic parameter is most critical to monitor?",
        options: [
            "Peak area reproducibility",
            "Retention time stability and peak purity",
            "Column back pressure",
            "Mobile phase pH"
        ],
        correct: "B",
        explanation: "In stability studies, retention time stability indicates consistent chromatographic conditions, while peak purity assessment (using photodiode array or MS detection) ensures that the main peak doesn't contain degradation products co-eluting with the active ingredient. Changes in retention time or peak purity can indicate method or sample stability issues."
    },
    {
        question: "What is the primary function of the mobile phase buffer in pharmaceutical HPLC?",
        options: [
            "To increase detector sensitivity",
            "To control pH and improve peak shape and reproducibility",
            "To reduce column back pressure",
            "To increase organic solvent miscibility"
        ],
        correct: "B",
        explanation: "Mobile phase buffers control pH to ensure ionizable compounds exist in a consistent ionization state, providing reproducible retention times and peak shapes. For basic drugs, acidic buffers (pH 2-3) protonate amino groups, while for acidic drugs, neutral to slightly acidic pH maintains consistent ionization. This is crucial for method robustness and reproducibility."
    },
    {
        question: "Which column dimension typically provides the best compromise between efficiency and analysis time?",
        options: [
            "150 mm × 4.6 mm, 5 μm particles",
            "300 mm × 4.6 mm, 10 μm particles",
            "50 mm × 2.1 mm, 1.8 μm particles",
            "250 mm × 4.6 mm, 3 μm particles"
        ],
        correct: "A",
        explanation: "A 150 mm × 4.6 mm column with 5 μm particles provides an excellent balance of efficiency, analysis time, and method robustness. It offers sufficient theoretical plates for most pharmaceutical separations while maintaining reasonable back pressure and analysis times. This dimension is widely used in pharmaceutical analysis for method development and routine analysis."
    },
    {
        question: "What is the most critical factor in sample preparation for column chromatography?",
        options: [
            "Sample concentration",
            "Filtration to remove particulates and dissolution in appropriate solvent",
            "Sample volume",
            "Storage temperature"
        ],
        correct: "B",
        explanation: "Proper sample preparation requires filtration (0.45 or 0.22 μm) to remove particulates that could clog the column and dissolution in a solvent compatible with the mobile phase. Particulates can cause column plugging and pressure increases, while inappropriate solvents can cause peak distortion or precipitation in the column. Clean, properly dissolved samples are essential for reliable results."
    },
    {
        question: "In method validation, what does the specificity parameter assess?",
        options: [
            "The method's ability to measure the analyte in the presence of impurities, degradants, and matrix components",
            "The range of concentrations that can be measured",
            "The precision of the analytical method",
            "The stability of the analytical solution"
        ],
        correct: "A",
        explanation: "Specificity (or selectivity) demonstrates that the analytical method can unequivocally assess the analyte in the presence of components that may be expected to be present, including impurities, degradation products, and matrix components. This is typically shown by resolution between peaks and peak purity analysis using photodiode array or mass spectrometric detection."
    },
    {
        question: "What is the primary advantage of using mass spectrometry detection in pharmaceutical LC analysis?",
        options: [
            "Lower cost compared to UV detection",
            "Higher flow rate compatibility",
            "Structural identification capability and high specificity",
            "Better compatibility with all buffer systems"
        ],
        correct: "C",
        explanation: "Mass spectrometry provides structural identification through molecular ion and fragmentation patterns, offering unparalleled specificity for compound identification and quantification. This is particularly valuable for pharmaceutical analysis where metabolite identification, impurity characterization, and confirmation of drug identity are critical. LC-MS/MS also provides excellent sensitivity for trace analysis."
    },
    {
        question: "Which factor most significantly affects the selectivity (α) in reverse phase chromatography?",
        options: [
            "Flow rate",
            "Column temperature",
            "Mobile phase composition and pH",
            "Injection volume"
        ],
        correct: "C",
        explanation: "Mobile phase composition (particularly the ratio of organic to aqueous phase) and pH most significantly affect selectivity in reverse phase chromatography. Different organic modifiers (methanol vs. acetonitrile) can provide different selectivity patterns, while pH affects the ionization state of ionizable compounds, dramatically changing their retention and relative elution order."
    },
    {
        question: "What is the recommended approach for troubleshooting poor peak shapes in HPLC?",
        options: [
            "Immediately replace the column",
            "Systematically check mobile phase preparation, column condition, and instrument parameters",
            "Only adjust the flow rate",
            "Change to a different detection wavelength"
        ],
        correct: "B",
        explanation: "Systematic troubleshooting involves checking mobile phase pH and preparation, column condition (efficiency test), system peaks, injection solvent compatibility, and instrument parameters. Poor peak shapes can result from multiple causes including mobile phase issues, column degradation, system contamination, or inappropriate method parameters. A systematic approach identifies the root cause most efficiently."
    },
    {
        question: "In pharmaceutical quality control, what is the most important criterion for method acceptance?",
        options: [
            "Fastest analysis time possible",
            "Meeting regulatory requirements for accuracy, precision, specificity, and robustness",
            "Using the most expensive equipment available",
            "Achieving baseline separation for all peaks"
        ],
        correct: "B",
        explanation: "Regulatory compliance requires methods to meet ICH guidelines for validation parameters including accuracy, precision, specificity, linearity, range, detection/quantitation limits, and robustness. The method must reliably quantify the active ingredient and separate it from impurities and degradants within acceptable limits. Baseline separation is desirable but not always required if peaks are well-resolved and pure."
    }
];

// Quiz Application State
let currentQuestion = 0;
let userAnswers = [];
let score = 0;
let quizStarted = false;
let quizCompleted = false;

// DOM Elements
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const questionNumber = document.getElementById('questionNumber');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const answerStatus = document.getElementById('answerStatus');
const statusMessage = document.getElementById('statusMessage');
const explanation = document.getElementById('explanation');
const prevBtn = document.getElementById('prevBtn');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const quizSection = document.getElementById('quizSection');
const resultsSection = document.getElementById('resultsSection');
const reviewSection = document.getElementById('reviewSection');
const finalScore = document.getElementById('finalScore');
const scorePercentage = document.getElementById('scorePercentage');
const scoreMessage = document.getElementById('scoreMessage');
const restartBtn = document.getElementById('restartBtn');
const reviewBtn = document.getElementById('reviewBtn');
const backToResultsBtn = document.getElementById('backToResultsBtn');
const correctAnswers = document.getElementById('correctAnswers');
const incorrectAnswers = document.getElementById('incorrectAnswers');
const reviewList = document.getElementById('reviewList');

// Option elements
const optionElements = {
    A: { input: document.getElementById('optionA'), text: document.getElementById('optionAText') },
    B: { input: document.getElementById('optionB'), text: document.getElementById('optionBText') },
    C: { input: document.getElementById('optionC'), text: document.getElementById('optionCText') },
    D: { input: document.getElementById('optionD'), text: document.getElementById('optionDText') }
};

// Initialize Quiz
function initializeQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    quizStarted = true;
    quizCompleted = false;
    
    // Show quiz section, hide others
    quizSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    reviewSection.classList.add('hidden');
    
    displayQuestion();
}

// Display Current Question
function displayQuestion() {
    const question = quizData[currentQuestion];
    
    // Update progress
    updateProgress();
    
    // Update question content
    questionNumber.textContent = `Question ${currentQuestion + 1}`;
    questionText.textContent = question.question;
    
    // Update options
    const optionKeys = ['A', 'B', 'C', 'D'];
    optionKeys.forEach((key, index) => {
        optionElements[key].text.textContent = question.options[index];
        optionElements[key].input.checked = false;
    });
    
    // Reset UI state
    answerStatus.classList.add('hidden');
    optionsContainer.classList.remove('disabled');
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    
    // Clear option highlights
    optionKeys.forEach(key => {
        const label = optionElements[key].input.nextElementSibling;
        label.classList.remove('correct', 'incorrect');
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestion === 0;
    
    // If question was already answered, show the answer
    if (userAnswers[currentQuestion]) {
        showAnswer(userAnswers[currentQuestion].selected);
    }
}

// Update Progress Bar
function updateProgress() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
}

// Get Selected Answer
function getSelectedAnswer() {
    const checkedOption = document.querySelector('input[name="answer"]:checked');
    return checkedOption ? checkedOption.value : null;
}

// Show Answer and Explanation
function showAnswer(selectedAnswer) {
    const question = quizData[currentQuestion];
    const isCorrect = selectedAnswer === question.correct;
    
    // Store answer if not already stored
    if (!userAnswers[currentQuestion]) {
        userAnswers[currentQuestion] = {
            selected: selectedAnswer,
            correct: question.correct,
            isCorrect: isCorrect
        };
        
        if (isCorrect) {
            score++;
        }
    }
    
    // Highlight correct and incorrect answers
    const optionKeys = ['A', 'B', 'C', 'D'];
    optionKeys.forEach(key => {
        const label = optionElements[key].input.nextElementSibling;
        if (key === question.correct) {
            label.classList.add('correct');
        } else if (key === selectedAnswer && key !== question.correct) {
            label.classList.add('incorrect');
        }
    });
    
    // Show answer status
    answerStatus.classList.remove('hidden');
    answerStatus.className = `answer-status ${isCorrect ? 'correct' : 'incorrect'}`;
    statusMessage.textContent = isCorrect ? 'Correct!' : `Incorrect. The correct answer is ${question.correct}.`;
    explanation.textContent = question.explanation;
    
    // Update UI state
    optionsContainer.classList.add('disabled');
    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    
    // Change Next button text for last question
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'Show Results';
    } else {
        nextBtn.textContent = 'Next Question';
    }
}

// Handle Submit Answer
function submitAnswer() {
    const selectedAnswer = getSelectedAnswer();
    if (!selectedAnswer) {
        alert('Please select an answer before submitting.');
        return;
    }
    
    showAnswer(selectedAnswer);
}

// Handle Next Question
function nextQuestion() {
    if (currentQuestion === quizData.length - 1) {
        showResults();
    } else {
        currentQuestion++;
        displayQuestion();
    }
}

// Handle Previous Question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

// Show Final Results
function showResults() {
    quizCompleted = true;
    
    // Hide quiz section, show results
    quizSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    
    // Calculate percentage
    const percentage = Math.round((score / quizData.length) * 100);
    
    // Display results
    finalScore.textContent = score;
    scorePercentage.textContent = `${percentage}%`;
    
    // Set score message based on performance
    let message = '';
    if (percentage >= 90) {
        message = 'Excellent! You have mastered column chromatography concepts.';
    } else if (percentage >= 80) {
        message = 'Very Good! You have a strong understanding of column chromatography.';
    } else if (percentage >= 70) {
        message = 'Good! You have a solid foundation, but review some concepts.';
    } else if (percentage >= 60) {
        message = 'Fair. Consider reviewing the material and practicing more.';
    } else {
        message = 'Needs improvement. Please review the column chromatography material thoroughly.';
    }
    
    scoreMessage.textContent = message;
}

// Show Review Section
function showReview() {
    resultsSection.classList.add('hidden');
    reviewSection.classList.remove('hidden');
    
    // Update summary stats
    const correct = userAnswers.filter(answer => answer.isCorrect).length;
    const incorrect = quizData.length - correct;
    
    correctAnswers.textContent = correct;
    incorrectAnswers.textContent = incorrect;
    
    // Generate review list
    reviewList.innerHTML = '';
    quizData.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${userAnswer.isCorrect ? 'correct' : 'incorrect'}`;
        
        reviewItem.innerHTML = `
            <div class="review-question">
                <strong>Question ${index + 1}:</strong> ${question.question}
            </div>
            <div class="review-answer">
                <strong>Your answer:</strong> ${userAnswer.selected} | 
                <strong>Correct answer:</strong> ${question.correct}
                ${!userAnswer.isCorrect ? `<br><strong>Explanation:</strong> ${question.explanation}` : ''}
            </div>
        `;
        
        reviewList.appendChild(reviewItem);
    });
}

// Restart Quiz
function restartQuiz() {
    initializeQuiz();
}

// Back to Results
function backToResults() {
    reviewSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
}

// Event Listeners
submitBtn.addEventListener('click', submitAnswer);
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', previousQuestion);
restartBtn.addEventListener('click', restartQuiz);
reviewBtn.addEventListener('click', showReview);
backToResultsBtn.addEventListener('click', backToResults);

// Option selection event listeners
Object.keys(optionElements).forEach(key => {
    optionElements[key].input.addEventListener('change', function() {
        if (optionsContainer.classList.contains('disabled')) {
            this.checked = false;
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !submitBtn.classList.contains('hidden')) {
        submitAnswer();
    } else if (e.key === 'ArrowRight' && !nextBtn.classList.contains('hidden')) {
        nextQuestion();
    } else if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
        previousQuestion();
    }
});

// Initialize the quiz when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeQuiz();
});