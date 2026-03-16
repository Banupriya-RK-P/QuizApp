// var main_container = document.querySelector(".main_container")
// var quiz_question_1 = document.querySelector("#quiz_question_1")
// var quiz_question_2 = document.querySelector("#quiz_question_2")
// var quiz_question_3 = document.querySelector("#quiz_question_3")
// var quiz_question_4 = document.querySelector("#quiz_question_4")
// var quiz_question_5 = document.querySelector("#quiz_question_5")
// var score = 0


//     var span_content = quiz_question_1.querySelectorAll("span")
//     console.log(span_content)
//     span_content.forEach(function(item){
//         item.addEventListener("click",function(){
//              if(item.id === "Q1_A-1"){
//                     score++
//                 }
//             span_content.forEach(function(opt){
               
//                  if(opt.id === "Q1_A-1"){
//                 opt.style.backgroundColor="green"
//             }
//             else{
//                opt.style.backgroundColor="red" 
//             }
//             opt.style.pointerEvents="none"
//             })
//             var next_button = document.createElement("button")
//             next_button.textContent = "Next"
//             quiz_question_1.appendChild(next_button)
            
//             next_button .addEventListener("click",function () {
//             quiz_question_1.style.display = "none"
//             quiz_question_2.style.display = "block"
//         })
//         })
      
//     })
//      var span_content_2 = quiz_question_2.querySelectorAll("span")
//     console.log(span_content)
//     span_content_2.forEach(function(item){
//         item.addEventListener("click",function(){
//             if(item.id === "Q2_A-1"){
//                     score++
//                 }
//             span_content_2.forEach(function(opt){
//                  if(opt.id === "Q2_A-1"){
//                 opt.style.backgroundColor="green"
//             }
//             else{
//                opt.style.backgroundColor="red" 
//             }
//             opt.style.pointerEvents="none"
//             })
//             var next_button = document.createElement("button")
//             next_button.textContent = "Next"
//             quiz_question_2.appendChild(next_button)
            
//             next_button .addEventListener("click",function () {
//             quiz_question_2.style.display = "none"
//             quiz_question_3.style.display = "block"
//         })
//         })
      
//     })

//      var span_content_3 = quiz_question_3.querySelectorAll("span")
//     console.log(span_content)
//     span_content_3.forEach(function(item){
//         item.addEventListener("click",function(){
//             if(item.id === "Q3_A-1"){
//                     score++
//                 }
//             span_content_3.forEach(function(opt){
//                  if(opt.id === "Q3_A-1"){
//                 opt.style.backgroundColor="green"
//             }
//             else{
//                opt.style.backgroundColor="red" 
//             }
//             opt.style.pointerEvents="none"
//             })
//             var next_button = document.createElement("button")
//             next_button.textContent = "Next"
//             quiz_question_3.appendChild(next_button)
            
//             next_button .addEventListener("click",function () {
//             quiz_question_3.style.display = "none"
//             quiz_question_4.style.display = "block"
//         })
//         })
      
//     })


//      var span_content_4 = quiz_question_4.querySelectorAll("span")
//     console.log(span_content)
//     span_content_4.forEach(function(item){
//         item.addEventListener("click",function(){
//             if(item.id === "Q4_A-1"){
//                     score++
//                 }
//             span_content_4.forEach(function(opt){
//                  if(opt.id === "Q4_A-1"){
//                 opt.style.backgroundColor="green"
//             }
//             else{
//                opt.style.backgroundColor="red" 
//             }
//             opt.style.pointerEvents="none"
//             })
//             var next_button = document.createElement("button")
//             next_button.textContent = "Next"
//             quiz_question_4.appendChild(next_button)
            
//             next_button .addEventListener("click",function () {
//             quiz_question_4.style.display = "none"
//             quiz_question_5.style.display = "block"
//         })
//         })
      
//     })

//      var span_content_5 = quiz_question_5.querySelectorAll("span")
//     console.log(span_content)
//     span_content_5.forEach(function(item){
//         item.addEventListener("click",function(){
//             if(item.id === "Q5_A-1"){
//                     score++
//                 }
//             span_content_5.forEach(function(opt){
//                  if(opt.id === "Q5_A-1"){
//                 opt.style.backgroundColor="green"
//             }
//             else{
//                opt.style.backgroundColor="red" 
//             }
//             opt.style.pointerEvents="none"
//             })
//             var finish_button = document.createElement("button")
//             finish_button.textContent = "Finsh Quiz"
//             quiz_question_5.appendChild(finish_button)
            
//             finish_button .addEventListener("click",function () {
//             quiz_question_5.style.display = "none"
//             var result_container = document.createElement("div")
//             result_container.className="result"
//             result_container.style.backgroundColor="lightblue"
//             result_container.textContent= "your result is" +score+ "/5"
//             var restart = document.createElement("button")
//             restart.textContent = "Restart Quiz"
//             result_container.appendChild(restart)
//             restart.addEventListener("click",function(){
//                location.reload()
//             })
//             main_container.appendChild(result_container)
//         })
//         })
      
//     })
    
    


var main_container = document.querySelector(".main_container")
var quiz_container = document.querySelectorAll(".quiz_questions")
var score =0
var correct_answer = ["Q1_A-1","Q2_A-4","Q3_A-3","Q4_A-2","Q5_A-2"]

quiz_container.forEach(function(question,index){
     var options = question.querySelectorAll("span")
     options.forEach(option=>{
        option.addEventListener("click",function () {
            var correct_ans = correct_answer[index]
            options.forEach(opt=>{
                if(opt.id === correct_ans){
                    opt.style.backgroundColor="green"
                }
                else{
                    opt.style.backgroundColor="rgb(195, 21, 21)"
                }
                
            })
            if(option.id === correct_ans){
                score++
            }
            showNextButton(question,index)
        })
     })
    })

    function showNextButton(question,index){
        if(question.querySelector("button")) return
        const next_button = document.createElement("button")
        if(index === quiz_container.length -1){
            next_button.textContent = "Finish Quiz"
        }
        else {
            next_button.textContent = "Next"
        }
        question.appendChild(next_button)


        next_button.addEventListener("click", () => {

        question.style.display = "none"

        if(index === quiz_container.length-1){
            showResult()
        }else{
            quiz_container[index+1].style.display = "block"
        }

    })

    }

    function showResult(){

    const result = document.createElement("div")
    result.className = "result"
     var greeting = document.createElement("span")
    if(score === 5){
        
         greeting.textContent = "Congratulations"
        
    }
    else if (score === 4)
    {
      
         greeting.textContent = "Good Try"
         
    }
    else{
        greeting.textContent = "Low score , Try next time"
         
    }
    result.appendChild(greeting) 
    const scoreText = document.createElement("p")
    scoreText.textContent = `Your Score: ${score}/5`

    result.appendChild(scoreText)

    const restart = document.createElement("button")
    restart.textContent = "Restart Quiz"

    restart.addEventListener("click", () => location.reload())

    result.appendChild(restart)
    main_container.appendChild(result)

}