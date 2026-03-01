function calculateBMI() {

    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    height = height / 100;

    let bmi = weight / (height * height);

    document.getElementById("bmiResult").innerHTML =
    "Your BMI is " + bmi.toFixed(2);

    let category = document.getElementById("category");
    let progress = document.getElementById("progress-bar");
    let advice = document.getElementById("advice");

    let percent = (bmi / 40) * 100;
    progress.style.width = percent + "%";

    if (bmi < 18.5) {

        category.innerHTML = "Underweight";
        category.style.color = "orange";
        progress.style.background = "orange";
        document.body.style.background = "#ffe5b4";

        advice.innerHTML =
        "You should eat more nutritious food, increase protein intake and do strength training.";

    }
    else if (bmi >= 18.5 && bmi < 25) {

        category.innerHTML = "Normal";
        category.style.color = "green";
        progress.style.background = "green";
        document.body.style.background = "#b6fcb6";

        advice.innerHTML =
        "Great! Maintain your current diet and do regular exercise to stay fit.";

    }
    else {

        category.innerHTML = "Overweight";
        category.style.color = "red";
        progress.style.background = "red";
        document.body.style.background = "#ffb3b3";

        advice.innerHTML =
        "You should do daily exercise, reduce junk food and maintain a calorie deficit diet.";

    }
}