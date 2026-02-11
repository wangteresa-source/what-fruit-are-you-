function TestsFunction() {
    var Q = document.getElementById("TestsDiv");
    var S = document.getElementById("intro");

    Q.style.display = "block";
    S.style.display = "none";

    startQuiz();
}

const questions = [
    {
        question: "You wake up, the sunlight peeking through the blinds.",
        image: "imgs/1.png",
        answers: [
            {
                text: "What should I do today? Are my friends awake? What should I have for breakfast?",
                add: { Ex: +1, Nt: +1, Th: +1, Ju: +1 }
            },
            {
                text: "What time is it….? 10AM is still early…. 5 more minutes…..",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Did I oversleep? Oh no! It’s 10AM, I’m late! What am I going to do, what’ll I tell my boss? Wait — it’s a Saturday.",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "* Open my phone and scroll *",
                add: { In: +1, Nt: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question:
            "After laying around for just a bit longer, you decide it’s time for breakfast! Today you’re craving:",
        image: "imgs/2.png",
        answers: [
            {
                text: "Eggs, chicken breasts, and a protein shake.",
                add: { Ex: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Fresh fruit on either overnight oats or yogurt.",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "Coffee or tea with buttered toast.",
                add: { In: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "Light congee with some pickled vegetables on the side.",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            }
        ]
    },
    {
        question:
            "Thinking about breakfast, your stomach starts growling… But, when you look in the fridge, it’s empty!",
        image: "imgs/3.png",
        answers: [
            {
                text: "Ah… I guess I really have been busy these days… ",
                add: { In: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Oops… I forgot that I forgot to buy groceries last week… ",
                add: { Ex: +1, Nt: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Oh my god this is my thirteenth reason why. ",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "… Did someone break in last night ;;",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question:
            "You remember the market that recently opened nearby, maybe it’ll have something tasty! Looking in your wardrobe, you decide to put on:",
        image: "imgs/4.png",
        answers: [
            {
                text: "Short sleeves and breezy clothes! I can’t stand the heat…",
                add: { Ex: +1, Se: +1, Th: +1, Pe: +1 }
            },
            {
                text: "Since it’s been sunny these days, maybe I’ll wear something light? But what if it gets cold? I’ll bring a jacket just in case.",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "I might want to hang out with friends later, and we’ll probably take pictures…. Let me see what’s trendy these days!",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "* Check the weather app *",
                add: { In: +1, Nt: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question:
            "The sun is shining, the streets are bustling, it’s a good day to be out! As you walk to the market, you:",
        image: "imgs/5.png",
        answers: [
            {
                text: "Check my phone for the fastest way to the market — I’m starving!",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Look around and picture a film with yellow captions as a moody song plays.",
                add: { In: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Text my friends and see what they’re doing today. There’s a cafe that’s been all over my feed and I wanna go so bad!",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Step on a crack and you break your mother’s back! I remember playing that as a kid. Has that rock always been there?",
                add: { Ex: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question: "You reach the market and step inside, what will you do now?",
        image: "imgs/6.png",
        answers: [
            {
                text: "This is so cute! Those keychains are pretty, but I’m hungry, I’ll check it out in a second. They have tanghulu! Oh, but sugar will kill my appetite, and I want to try a bit of everything!",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "I saw online that this was really tasty, let’s go find it!",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "It’s so busy… there’s so many people… I’m overstimulated........ I’ll try to find what I was craving and leave fast……..",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "Let’s just start walking and see what looks good ~~~",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question: "Approaching the stall, the vendor waves to you. He says, “Welcome, Welcome! What would you like?”",
        image: "imgs/7.png",
        answers: [
            {
                text: "Look through the display and see whichever one looks the best!",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Ask what the vendor recommends.",
                add: { Ex: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "Panic and order whichever one I see first.",
                add: { In: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "I haven’t tried this one before, let’s try something new!",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question: "The food looks great! But you notice the side topping you ordered is missing… What do you do?",
        image: "imgs/8.png",
        answers: [
            {
                text: "Tell the vendor something’s missing, gotta get my money’s worth.",
                add: { Ex: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Should I ask…? Do I have to…. Are they busy…? I guess I should…? But I don’t want to bother them… It’s okay! I paid for it, there’s no problem with me asking!!!!!!",
                add: { In: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Oh, it’s okay, I can live with that. Let’s see what else there is in the market!",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "* Eat in silence, a single tear forming at the corner of your eye. *",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question:
            "Your mouth is happy, your stomach is full! As you keep walking through the market, you stop at a stall with some keychains hanging. Which one catches your eye?",
        image: "imgs/9.png",
        answers: [
            {
                text: "A fluffy rabbit that matches your aesthetic perfectly!",
                add: { In: +1, Nt: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "A cute cat that pairs well with anything.",
                add: { Ex: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "A beaded jellyfish with a fantasy vibe.",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "A ..… thing? With teeth??",
                add: { In: +1, Se: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question:
            "Right next to you is a stall with all kinds of jewelry. The vendor sees you looking at them, and starts explaining the stories behind each piece.",
        image: "imgs/10.png",
        answers: [
            {
                text: "Try on a few before walking away.",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "These look great, but they’re a bit out of my price range right now.",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "How special, when else will I get this chance? What if I want it later, but it’s gone forever? I’ll take this one!",
                add: { Ex: +1, Nt: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "If I stay quiet, they’ll leave. * Smile and nod… *",
                add: { In: +1, Nt: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question: "You keep walking, when you hear someone call your name. Turns out it’s your old classmate!",
        image: "imgs/11.png",
        answers: [
            {
                text: "Pretend I didn’t hear and stare intensely at whatever stall I’m at..",
                add: { In: +1, Nt: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Oh wow, I haven’t seen them in a while!",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Walk to them and ask them how they’ve been.",
                add: { Ex: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "Wave them over, and maybe we can look around the market together!",
                add: { In: +1, Nt: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question:
            "Your classmate rushes over to you, and as you catch up, your classmate mentions a strange dream they had recently. The first dream goes on to another, and then another, and then another…",
        image: "imgs/12.png",
        answers: [
            {
                text: "What is this LOL ??",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "OMG that reminds me of a dream I had recently, I’ll bring it up after they finish.",
                add: { Ex: +1, Nt: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "OH Look at the time! Sorry, gotta go, catch up another time??",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Can someone call me, like, right now.......",
                add: { In: +1, Se: +1, Fe: +1, Pe: +1 }
            }
        ]
    },
    {
        question:
            "That was… interesting. Looks like it’s getting late though, and the market is closing soon. What is your final stop?",
        image: "imgs/13.png",
        answers: [
            {
                text: "One last dessert to end off the day!",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Somewhere that had a lot of people, maybe the line is shorter now?",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "The first stall we went, there’s another thing I wanted to try!",
                add: { Ex: +1, Nt: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Something along the way, I don’t want to be caught up in a crowd.",
                add: { In: +1, Nt: +1, Fe: +1, Pe: +1 }
            }
        ]
    },
    {
        question: "You finally leave the market, and take in the crisp night air. How are you feeling right now?",
        image: "imgs/14.png",
        answers: [
            {
                text: "I wonder if anyone's still up?",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Tired... Can't wait to get home",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            },
            {
                text: "This was fun, I feel refreshed!",
                add: { Ex: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "What am I doing tomorrow?",
                add: { In: +1, Nt: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question: "Suddenly, your phone buzzes. A friend texted, asking you if you want to hang out!",
        image: "imgs/15.png",
        answers: [
            {
                text: "hello who is this",
                add: { In: +1, Nt: +1, Th: +1, Ju: +1 }
            },
            {
                text: "This late? What happened??",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "sfhsakjfdhsajkfds",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "OMG YAY and I didn't even have to ask",
                add: { Ex: +1, Se: +1, Th: +1, Pe: +1 }
            }
        ]
    },
    {
        question:
            "Your friend is feeling nostalgic and wants to grab dinner at a spot you two used to go all the time. Will you go with them?",
        image: "imgs/16.png",
        answers: [
            {
                text: "WAIT YES!! We haven't been in so long",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Yeah just give me like ten mins to recharge",
                add: { In: +1, Nt: +1, Th: +1, Ju: +1 }
            },
            {
                text: "Only if you're paying",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "yeah sure lol",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            }
        ]
    },
    {
        question:
            "You meet up with your friend, and walk the same roads you’ve walked a thousand times before. As you sit down, the smells begin to remind you of old times, and the menu is just as you remember. The server comes up and asks what you’d like.",
        image: "imgs/17.png",
        answers: [
            {
                text: "I’ll order something nostalgic and warm, the dish we had on rainy days",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "I remember having this when my ex and I broke up ;;;;;;;",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "I never actually tried this one before, maybe it was some hidden gem?",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "We always order this one, it's such a classic",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question:
            "As you eat, you two reminisce about the past, and your friend reminds you of the movie theater down the road. What kind of movies do you remember watching?",
        image: "imgs/18.png",
        answers: [
            {
                text: "Cheesy Rom-coms",
                add: { Ex: +1, Se: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Coming-of-age movies that we thought were soo deep",
                add: { In: +1, Nt: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "All kinds of horror, and sleeping over because we were too scared to walk home after",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "Dramas that we would debrief after binging",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question:
            "It was nice catching up with your friend, but now it's time to head home. On the way back, you think:",
        image: "imgs/19.png",
        answers: [
            {
                text: "That was a lot of fun, but I don't think I have the stamina to do this again",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "I wonder what I'll do tomorrow?",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "Just enjoy the quiet night~~~",
                add: { In: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "god i cant wait to get home",
                add: { Ex: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    },
    {
        question: "Home at last!!!!!",
        image: "imgs/20.png",
        answers: [
            {
                text: "Start sending texts asking to hang out",
                add: { Ex: +1, Nt: +1, Fe: +1, Pe: +1 }
            },
            {
                text: "Face masks and everything showers",
                add: { In: +1, Se: +1, Fe: +1, Ju: +1 }
            },
            {
                text: "Doomscroll for 5 more hrs",
                add: { Ex: +1, Nt: +1, Th: +1, Pe: +1 }
            },
            {
                text: "knocking out for 13 hrs do NOT disturb",
                add: { In: +1, Se: +1, Th: +1, Ju: +1 }
            }
        ]
    }
];

const mbtiScores = {
    Ex: 0,
    In: 0,
    Se: 0,
    Nt: 0,
    Th: 0,
    Fe: 0,
    Pe: 0,
    Ju: 0
};

let currentQuestionIndex = 0;

function startQuiz() {
    currentQuestionIndex = 0;

    Object.keys(mbtiScores).forEach((key) => {
        mbtiScores[key] = 0;
    });

    nextButton.innerHTML = "Next";
    nextButton.style.display = "none";
    showQuestion();
}

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-button");
const imageContainer = document.getElementById("image-container");

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;

    if (currentQuestion.image) {
        const img = document.createElement("img");
        img.src = currentQuestion.image;
        img.alt = `Question ${currentQuestionIndex + 1}`; 
        img.title = `Question ${currentQuestionIndex + 1}`; 
        img.classList.add("question-image");

        if (imageContainer) {
            imageContainer.innerHTML = ""; 
            imageContainer.appendChild(img);
        }
    }

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        button.dataset.hasAdd = "true";
        button.dataset.answerIndex = index;

        answerButtons.appendChild(button);

        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
     if (imageContainer) {
        imageContainer.innerHTML = '';
    } else {
        const existingImg = questionElement.nextElementSibling;
        if (existingImg && existingImg.classList.contains('question-image')) {
            existingImg.remove();
        }
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const hasAdd = selectedBtn.dataset.hasAdd === "true";
    const answerIndex = parseInt(selectedBtn.dataset.answerIndex);

    // Remove any previous selections
    Array.from(answerButtons.children).forEach((button) => {
        button.classList.remove("selected");
    });

    selectedBtn.classList.add("selected");

    if (hasAdd && answerIndex !== undefined) {
        // Update MBTI scores
        const currentQuestion = questions[currentQuestionIndex];
        const selectedAnswer = currentQuestion.answers[answerIndex];

        if (selectedAnswer.add) {
            Object.entries(selectedAnswer.add).forEach(([mbtiType, points]) => {
                if (mbtiScores.hasOwnProperty(mbtiType)) {
                    mbtiScores[mbtiType] += points;
                }
            });

            console.log("Current MBTI Scores:", mbtiScores);
        }
    }

    nextButton.style.display = "block";
}

function calculateMBTI() {
    // Calculate final MBTI type based on scores
    let mbtiType = "";

    // E vs I
    console.log(`Ex (${mbtiScores.Ex}) vs In (${mbtiScores.In})`);
    mbtiType += mbtiScores.Ex >= mbtiScores.In ? "Ex" : "In";

    // S vs N (Se vs Nt)
    console.log(`S (${mbtiScores.Se}) vs N (${mbtiScores.Nt})`);
    mbtiType += mbtiScores.Se >= mbtiScores.Nt ? "Se" : "Nt";

    // T vs F (Th vs Fe)
    console.log(`T (${mbtiScores.Th}) vs F (${mbtiScores.Fe})`);
    mbtiType += mbtiScores.Th >= mbtiScores.Fe ? "Th" : "Fe";

    // J vs P (Ju vs Pe)
    console.log(`J (${mbtiScores.Ju}) vs P (${mbtiScores.Pe})`);
    mbtiType += mbtiScores.Ju >= mbtiScores.Pe ? "Ju" : "Pe";

    return mbtiType;
}

function showTopFruit() {
    resetState();

    // Calculate final MBTI
    const finalMBTI = calculateMBTI();

    questionElement.innerHTML = `Your MBTI Type: ${finalMBTI}`;

    nextButton.innerHTML = "Play Again?";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showTopFruit();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
        handleNextButton();
    } else if (currentQuestionIndex === questions.length - 1) {
        handleNextButton();
    } else {
        startQuiz();
    }
});
