// Function to change video dynamically
function playVideo(title, videoId) {
    const iframe = document.getElementById('main-video');
    const titleElement = document.getElementById('video-title');
    
    // Update the YouTube URL
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    
    // Update the title text
    titleElement.innerText = "Currently Watching: " + title;
}

// Interactive Quiz Function
function checkAnswer(isCorrect) {
    const feedback = document.getElementById('feedback');
    const fill = document.querySelector('.fill');
    const percentText = document.getElementById('percent-text');

    if (isCorrect) {
        feedback.innerText = "Correct! Well done. 🎉";
        feedback.style.color = "#059669";
        
        // Increase progress bar as a reward
        fill.style.width = "75%";
        percentText.innerText = "75%";
    } else {
        feedback.innerText = "Incorrect. Try again!";
        feedback.style.color = "#dc2626";
    }
}