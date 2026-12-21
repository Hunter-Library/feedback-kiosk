
function onSmileyClick(smiley){
    console.log("Smiley clicked: " + smiley);

    if(smiley.classList.contains('selected')){
        console.log("Smiley already selected, deselecting: " + smiley);
        smiley.classList.remove('selected');
        adjustSubmitButtonState(false);
        return;
    }

    disableSmileyButtons();
    smiley.classList.add('selected');
    adjustSubmitButtonState(true);
}

function disableSmileyButtons() {
    const smileyButtons = document.querySelectorAll('.smiley-button');
    smileyButtons.forEach(button => {
        button.classList.add('disabled');
        button.classList.remove('selected');
    });
}

function adjustSubmitButtonState(isSelected) {
    const submitButton = document.querySelector('.submit-btn');
    if (isSelected) {
        submitButton.classList.remove('disabled');
    } else {
        submitButton.classList.add('disabled');
    }
}

function onSubmitClick() {
    console.log("Submit button clicked.");

    dateTime = new Date().toISOString();
    dateTime = dateTime.replace('T', ' ').substring(0, 19); // Format to "YYYY-MM-DD HH:MM:SS"

    const selectedSmiley = document.querySelector('.smiley-button.selected');
    if (selectedSmiley) {
        updateSpreadsheet(selectedSmiley.getAttribute('rating'), dateTime);
    }
}

async function updateSpreadsheet(rating, dateTime) {
    const scriptURL = "MACRO_URL";

    const data = {
        rating: rating,
        dateTime: dateTime
    };

    document.getElementById('middle-page').innerHTML = "<h2>Your response has been submitted. Thank you!</h2>";

    await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(data)
    });
    location.reload();
}