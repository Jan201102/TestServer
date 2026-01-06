document.addEventListener('DOMContentLoaded', function() {
    const numberInput = document.getElementById('numberInput');
    const sendButton = document.getElementById('sendButton');
    const responseDiv = document.getElementById('response');

    sendButton.addEventListener('click', sendNumber);
    
    // Also send on Enter key
    numberInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            sendNumber();
        }
    });

    function sendNumber() {
        const value = numberInput.value;
        
        if (value === '') {
            showResponse('Please enter a number!', 'error');
            return;
        }

        // Send GET request to the server
        fetch(`/api/number?value=${encodeURIComponent(value)}`)
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    showResponse(`Number ${data.received} sent successfully!`, 'success');
                } else {
                    showResponse('Error: ' + data.message, 'error');
                }
            })
            .catch(error => {
                showResponse('Error connecting to server: ' + error.message, 'error');
            });
    }

    function showResponse(message, type) {
        responseDiv.textContent = message;
        responseDiv.className = 'response ' + type;
    }
});
