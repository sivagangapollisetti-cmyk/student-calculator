function showResult() {
    let subject1 = Number(document.getElementById("m1").value);
    let subject2 = Number(document.getElementById("m2").value);
    let subject3 = Number(document.getElementById("m3").value);

    let total = subject1 + subject2 + subject3;
    let message = "";
    let backgroundColor = "";

    // Grading Logic & Dynamic Colors
    if (total >= 240) {
        message = "Grade: A 🌟 (Excellent!)";
        backgroundColor = "#d4edda"; // Light Green
    } else if (total >= 180) {
        message = "Grade: B 📑 (Good Job!)";
        backgroundColor = "#d1ecf1"; // Light Blue
    } else if (total >= 105) {
        message = "Grade: C 📈 (Passed)";
        backgroundColor = "#fff3cd"; // Light Yellow
    } else {
        message = "Grade: F ❌ (Failed - Need Improvement)";
        backgroundColor = "#f8d7da"; // Light Red
    }

    // Display the text results
    document.getElementById("answer").innerHTML = "Total Marks: " + total + "<br>" + message;
    
    // Change the background color of the entire app box dynamically!
    document.querySelector(".container").style.backgroundColor = backgroundColor;
}