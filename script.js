// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; 
            displayLoveGifs(); 
        });
    } else if (option === 'no') {
        document.getElementById('no-button').innerText = 'You sure?'; 
        
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; 
        yesButton.style.fontSize = newSize + 'px';
    } else {
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) {
            callback();
        }
    }, 2000);
}

// Function to display the first GIF initially
function displayFirstGif() {
    var imageContainer = document.getElementById('image-container');
    var gifImage = new Image();

    gifImage.src = 'GIF-2026-02-14-14-54-51.gif'; 
    gifImage.alt = 'Love GIF';

    gifImage.onload = function() {
        imageContainer.appendChild(gifImage);
    };
}

// Function to display all love GIFs after clicking YES
function displayLoveGifs() {
    document.getElementById('image-container').innerHTML = '';
    var imageContainer = document.getElementById('image-container');

    var gifs = [
        'GIF-2026-02-14-15-38-25.gif',
        'GIF-2026-02-14-16-42-03.gif',
        'GIF-2026-02-14-16-42-41.gif',
        'GIF-2026-02-14-16-43-40.gif'
    ];

    gifs.forEach(function(src) {
        var img = new Image();
        img.src = src;
        img.alt = 'Love GIF';
        img.style.width = "200px";
        img.style.margin = "10px";

        img.onload = function() {
            imageContainer.appendChild(img);
        };
    });

    document.getElementById('options').style.display = 'none';
}

// Display the first GIF initially
displayFirstGif();