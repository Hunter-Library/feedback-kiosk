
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

    const dateTime = new Date().toISOString();

    const selectedSmiley = document.querySelector('.smiley-button.selected');
    if (selectedSmiley) {
        updateSpreadsheet(selectedSmiley.getAttribute('rating').toString(), dateTime);
    }
}

async function fetchSharepointReqDigest() {
    const response = await fetch(
        "http://catamountwcu-my.sharepoint.com/personal/tcadams_wcu_edu/_api/contextinfo",
        {
            method: "POST",
            headers: {
                "Accept": "application/json;odata=verbose"
            }
        }
    );

    const data = await response.json();

    const digest = data.d.GetContextWebInformation.FormDigestValue;

    return(digest);
}

function updateSpreadsheet(rating, dateTime) {
    fetch("http://catamountwcu-my.sharepoint.com/personal/tcadams_wcu_edu/_api/web/lists/GetByTitle('Hunter Library Satisfaction Survey')", {
        method: "POST",
        headers: {
            "X-HTTP-Method":"MERGE",
            "accept": "application/json;odata=verbose",
            "content-type": "application/json;odata=verbose",
            "X-RequestDigest": fetchSharepointReqDigest(),
            "IF-MATCH": "*"
        },
        body: JSON.stringify({ '__metadata': { 'type': 'SP.List' }, 'Title': 'New title', 'Rating': rating, 'Date/Time': dateTime }),
    });
}