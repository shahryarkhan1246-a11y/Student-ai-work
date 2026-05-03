function getAnswer(){

    let q = document.getElementById("question").value.toLowerCase();
    let answer = "";

    if(q.includes("math")){
        answer = "📘 Math: Roz practice karo aur formulas revise karo.";
    }
    else if(q.includes("science")){
        answer = "🔬 Science: Concepts samjho, ratta avoid karo.";
    }
    else if(q.includes("english")){
        answer = "📖 English: Daily reading aur vocabulary improve karo.";
    }
    else if(q.includes("computer")){
        answer = "💻 Computer: Coding seekho (HTML, CSS, JavaScript se start karo).";
    }
    else{
        answer = "🤖 AI: Ye demo system hai. Real AI connect karne par advanced answers milenge.";
    }

    document.getElementById("answer").innerHTML = answer;
}