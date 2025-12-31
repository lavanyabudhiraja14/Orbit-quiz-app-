document.addEventListener('DOMContentLoaded',()=>{


    
    const startbtn = document.getElementById("start-btn");
    const nextbtn = document.getElementById("next-btn");
    const restartbtn = document.getElementById("restart-btn");
    const questioncontainer = document.getElementById("question-container");
    const questiontext = document.getElementById("question-text");
    const choiceslist = document.getElementById("choices-list");
    const resultcontainer = document.getElementById("result-container");
    const scoreDisplay = document.getElementById("score");
    
    const clickSound = new Audio("click.wav");
    const correctSound = new Audio("correct-ans.mp3");
    const wrongSound = new Audio("wrong-ans.mp3");

    




    const Questions = [
        {
            question: "What is a black hole?",
            choices: ["A hole in space that sucks everything instantly",
                " A region where gravity is so strong that not even light can escape",
                "A dark planet with no light",
                " A collapsed galaxy"],
            answer:" A region where gravity is so strong that not even light can escape",
        },
        {
            question: "What is the event horizon of a black hole?",
            choices: [
              "The center of a black hole",
              "The point beyond which nothing can escape",
              "A ring of light around the black hole",
              "The explosion of a star"
            ],
            answer: "The point beyond which nothing can escape"
          },
      
          {
            question: "What is a wormhole?",
            choices: [
              "A tunnel connecting two distant points in space-time",
              "A type of black hole",
              "A dying star",
              "A galaxy collision"
            ],
            answer: "A tunnel connecting two distant points in space-time"
          },
      
          {
            question: "What is a supernova?",
            choices: [
              "The birth of a star",
              "A planet explosion",
              "A massive explosion at the end of a star’s life",
              "A black hole forming instantly"
            ],
            answer: "A massive explosion at the end of a star’s life"
          },
      
          {
            question: "What can be left behind after a supernova?",
            choices: [
              "Only dust",
              "A planet",
              "A neutron star or a black hole",
              "Another galaxy"
            ],
            answer: "A neutron star or a black hole"
          },
      
          {
            question: "What is a neutron star?",
            choices: [
              "A star made mostly of gas",
              "A star made almost entirely of neutrons",
              "A small black hole",
              "A frozen planet"
            ],
            answer: "A star made almost entirely of neutrons"
          },
      
          {
            question: "Which is the largest type of black hole?",
            choices: [
              "Mini black hole",
              "Stellar black hole",
              "Neutron hole",
              "Supermassive black hole"
            ],
            answer: "Supermassive black hole"
          },
      
          {
            question: "What causes a star to become a black hole?",
            choices: [
              "Too much sunlight",
              "Running out of nuclear fuel",
              "Collision with planets",
              "Rotation speed"
            ],
            answer: "Running out of nuclear fuel"
          },
      
          {
            question: "What is spaghettification?",
            choices: [
              "Stretching of objects due to extreme gravity",
              "A star explosion",
              "Creation of a wormhole",
              "Bending of light"
            ],
            answer: "Stretching of objects due to extreme gravity"
          },
      
          {
            question: "Are wormholes proven to exist?",
            choices: [
              "Yes, we have photos",
              "Yes, NASA uses them",
              "No, they are still theoretical",
              "Only near black holes"
            ],
            answer: "No, they are still theoretical"
          }
        ];

    let currentQuesIndex = 0;
    let score = 0; //default score

    startbtn.addEventListener('click',startQuiz)
    nextbtn.addEventListener('click',()=>{
        clickSound.play();
        currentQuesIndex++;
        if(currentQuesIndex<Questions.length){
            showQuestion();
        }else{
            showResult();
        }
    })
    restartbtn.addEventListener('click',()=>{
        currentQuesIndex = 0
        score = 0
        resultcontainer.classList.add("hidden")
        clickSound.play();
        startQuiz();
    })

    function startQuiz(){
        startbtn.classList.add("hidden");//start button will be hidden all the time while the questions are being answered
        resultcontainer.classList.add("hidden");
        questioncontainer.classList.remove("hidden")//ques need to be shown
        showQuestion();
        updateProgressBar();


    }
    function showQuestion(){
        nextbtn.classList.add("hidden");//until and unless user answrs the current qs should ot be able to move to nextquestion
        questiontext.textContent = Questions[currentQuesIndex].question;
        choiceslist.innerHTML = "" //clear prev choices 
        
        Questions[currentQuesIndex].choices.forEach(choice =>{
            const li = document.createElement("li")
            clickSound.play();
            li.textContent = choice
            
            li.addEventListener("click",()=>selectAnswer(choice))
            choiceslist.appendChild(li);
            updateProgressBar();

            
        });
    }
    function selectAnswer(choice){
        clickSound.play()
        const correctAnswer = Questions[currentQuesIndex].answer;
        if(choice==correctAnswer){
            
            score++;
            
        }
        nextbtn.classList.remove("hidden");
    }

    function showResult(){
        questioncontainer.classList.add('hidden');
        resultcontainer.classList.remove('hidden');//show result
        scoreDisplay.textContent = `${score} out of ${Questions.length}`

    }
    function updateProgressBar() {
        const progress =
          ((currentQuesIndex + 1) / Questions.length) * 100;
      
        document.getElementById("progress-bar").style.width =
          progress + "%";
      }
      


})