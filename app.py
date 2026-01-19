from flask import Flask, render_template, request, redirect, url_for
import sqlite3
import os

########################################################################
# 1. BASIC FLASK APP SETUP
########################################################################

# Create the Flask app object.
# __name__ tells Flask where this file is located,
# so it can find templates, static files, etc.
app = Flask(__name__)

# Secret key is used by Flask for things like sessions and flash messages.
# We aren't using those features yet, but setting this is a good habit.
# On Render, you should set SECRET_KEY in Environment Variables.
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-change-me")


########################################################################
# 2. DATABASE HELPER FUNCTIONS (USING SQLITE)
########################################################################

# SQLite database file location.
#
# IMPORTANT FOR DEPLOYMENT (Render):
# - Render's filesystem is ephemeral unless you attach a "Disk".
# - If you attach a disk, Render gives you a path like /var/data
#   and you can set DATABASE_PATH=/var/data/notes.db
#
# Locally, we default to a file next to app.py.
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.environ.get("DATABASE_PATH", os.path.join(BASE_DIR, "notes.db"))


def get_db_connection():
    """
    Create (or open) a connection to the SQLite database.

    - check_same_thread=False allows using the same connection in multiple
      places in simple apps. For bigger apps, you'd manage connections
      differently, but this is fine for learning.
    """
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    # This lets us access columns by name, e.g. row["content"]
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """
    Create the notes table if it does not already exist.

    This function is run once when the app starts.
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    # Simple table:
    # - id: unique number for each note
    # - content: text of the note
    cursor.execute(
        """
        CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL
        );
        """
    )

    conn.commit()
    conn.close()


# Create the database/table at startup.
# This runs when the app starts, including when Gunicorn imports app.py in production.
os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
init_db()


########################################################################
# 3. ROUTES (PAGES) FOR OUR APP
########################################################################

@app.route("/", methods=["GET", "POST"])
def index():
    """
    This is both:
    - The home page (shows the form + list of notes)
    - The place where the form sends new notes (POST)
    """

    # If the user submitted the form (HTTP POST request)
    if request.method == "POST":
        # Get the text the user typed in the form.
        # "note" is the name of the input in the HTML form.
        note_text = request.form.get("note", "").strip()

        # Only save non-empty notes
        if note_text:
            conn = get_db_connection()
            cursor = conn.cursor()

            # Insert the note into the database
            cursor.execute(
                "INSERT INTO notes (content) VALUES (?)",
                (note_text,),
            )

            conn.commit()
            conn.close()

        # Redirect to the home page (GET) so that
        # refreshing the page does NOT re-send the form.
        return redirect(url_for("index"))

    # If it's a GET request, we just want to show the page.
    # So we load all notes from the database.
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, content FROM notes ORDER BY id DESC;")
    notes = cursor.fetchall()
    conn.close()

    # Render the HTML template and pass the notes to it.
    return render_template("index.html", notes=notes)


@app.route("/edit/<int:note_id>", methods=["GET", "POST"])
def edit_note(note_id):
    """
    Edit an existing note.

    - GET  /edit/5  -> show a form with the current note text
    - POST /edit/5  -> save the updated text to the database
    """

    # If the user submitted the edit form (POST), update the note.
    if request.method == "POST":
        new_text = request.form.get("content", "").strip()

        # Only update if there's some text (avoid saving empty notes)
        if new_text:
            conn = get_db_connection()
            cursor = conn.cursor()

            # Update the note with this id
            cursor.execute(
                "UPDATE notes SET content = ? WHERE id = ?;",
                (new_text, note_id),
            )

            conn.commit()
            conn.close()

        # After saving, go back to the home page
        return redirect(url_for("index"))

    # If it's a GET request, fetch the note and show it in the edit form.
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, content FROM notes WHERE id = ?;", (note_id,))
    note = cursor.fetchone()
    conn.close()

    # If the note doesn't exist (wrong id), just go home.
    if note is None:
        return redirect(url_for("index"))

    return render_template("edit.html", note=note)


########################################################################
# 4. APP ENTRY POINT
########################################################################

if __name__ == "__main__":
    # Run the Flask development server.
    # - debug=True: auto-reloads and shows helpful errors (development only)
    # - host="0.0.0.0": listen on all network interfaces (needed for deployment)
    # - port: Render provides the port in the PORT environment variable
    debug_mode = os.environ.get("FLASK_DEBUG", "0") == "1"
    port = int(os.environ.get("PORT", "5000"))

    app.run(host="0.0.0.0", port=port, debug=debug_mode)

