# Linda Webserver

A simple Python web server that serves an HTML page with a number input field.

## Setup

1. Create a virtual environment:
   ```
   python -m venv venv
   ```

2. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Linux/Mac: `source venv/bin/activate`

3. Run the server:
   ```
   python server.py
   ```

4. Open your browser and navigate to: http://localhost:8000

## Usage

1. Enter a number in the input field
2. Click "Send" or press Enter
3. The number will be sent to the server via GET request
4. Check the terminal to see the received number printed

## Project Structure

```
Lindawebserver/
├── server.py          # Python web server
├── static/
│   ├── index.html     # Main HTML page
│   ├── style.css      # Styles
│   └── script.js      # Frontend JavaScript
├── venv/              # Virtual environment (after setup)
└── README.md          # This file
```
