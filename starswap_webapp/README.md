StarSwap – Photocard trading demo
==================================

This project is designed as a complete solution for the
"Web Application Development" Assignment 2.

You should customise:

* idol names and descriptions in ``app.py`` (inside the ``init-db``
  command);
* the sample photocard data in the same place;
* any text in the HTML templates, especially in ``index.html`` and
  ``dashboard.html``.

Key features
------------

* **Many‑to‑many relationship** between ``User`` and ``Card`` implemented
  via the ``UserCard`` association table with extra columns
  (``status`` and ``for_trade``).
* **Authentication** using Flask‑Login
  (register, log in, log out, login‑required areas).
* **Complex behaviour**:
  * an AJAX endpoint (``/api/usercard/toggle``) that lets users mark
    cards as "have", "want" or "tradeable" without reloading;
  * a small matching engine that suggests potential trade partners
    based on overlapping wants and tradeable cards.

Running locally
---------------

Create a virtual environment, install dependencies and start the app::

    python -m venv venv
    source venv/bin/activate  # Windows: venv\\Scripts\\activate
    pip install -r requirements.txt

Initialise the database with some sample data::

    flask --app app.py init-db

Run the development server::

    flask --app app.py run

The site will be available at http://127.0.0.1:5000/

Deploying to PythonAnywhere
---------------------------

The code is compatible with the standard Flask instructions on
PythonAnywhere.  Upload this folder, configure a new web app that
points at ``app:app`` and make sure the virtual environment includes
the packages from ``requirements.txt``.
