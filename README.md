## Simple Flask Notes App (Beginner Friendly)

This folder now also contains a **very simple Flask notes app** that shows:

- A **home page** at `/`
- A **form to add notes**
- A list that **displays saved notes**
- A small **SQLite database** to store notes

The important files for the Flask app are:

- `app.py` – main Python file with the Flask app
- `templates/base.html` – base HTML layout
- `templates/index.html` – home page (form + notes list)
- `static/style.css` – simple styling
- `requirements.txt` – Python dependencies

The existing React todo app files can be ignored if you only care about the Flask example.

---

## How to Run the Flask App Locally (Windows)

### 1. Install Python

Make sure you have **Python 3.10+** installed.

In PowerShell:

```powershell
python --version
```

If that shows an error, install Python from the official website (`https://www.python.org`).

### 2. Go to the project folder

In PowerShell:

```powershell
cd "C:\Users\pahlu\AI Projects\todo app"
```

### 3. (Optional but recommended) Create a virtual environment

```powershell
python -m venv .venv
.\.venv\Scripts\activate
```

You should now see `(.venv)` at the start of your prompt.

### 4. Install dependencies

```powershell
pip install -r requirements.txt
```

### 5. Run the Flask app

```powershell
python app.py
```

You should see output similar to:

```text
 * Running on http://127.0.0.1:5000
```

### 6. Open the app in your browser

Open a browser and go to:

```text
http://127.0.0.1:5000
```

You will see:

- A form to type a note and save it
- A list of all saved notes below the form

### 7. Stop the server

In the PowerShell window, press:

- `Ctrl + C`

