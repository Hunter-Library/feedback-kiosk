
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

    const selectedSmiley = document.querySelector('.smiley-button.selected');
    if (selectedSmiley) {
        updateSpreadsheet(selectedSmiley.getAttribute('rating'));
    }
}

function updateSpreadsheet(feedback) {
    const scriptURL = "https://script.google.com/macros/s/AKfycbxCItqCTCdIBQCH5FNZT8bpeRMjhA2lOobP90t7rGV0TFMI5s7-nNzUlRhxpnslfhKGMw/exec";
    // TODO: Add code to send data to the Google Apps Script endpoint
}