let answer = document.querySelectorAll(".answer")
let btn = document.querySelectorAll(".ans")
let question = document.querySelectorAll(".questions")
question.forEach(ques => {
    ques.addEventListener("click", () => {
        let index = Array.from(question).indexOf(ques);
        if(answer[index].classList.contains("hide")){
            answer[index].classList.remove("hide");
            btn[index].textContent = "X";
        }else{
            answer[index].classList.add("hide");
            btn[index].textContent = "+";
        }
    })
})