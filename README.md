# SG Dialect

## Goal of project

An initiative to help everyone learn Singaporean dialects easily anytime and anywhere.

## Nature

The open source nature of this project is for everyone to chip in and help the community out in learning!
Web developers, people with dialect knowledge, others with suggestions can all help to make this project a reality.

## Why a website, not an app?

Is an app really necessary? Having an app requires maintaing both the app code and the server code, requiring us to
have an app, a website and a backend server side, which all requires a lot of maintenance. A website would be a more
practical option in the long run.

## Screenshots

Some screenshots of the website's progress so far!
![SG Dialect Homepage](screenshots/ss_sgdialect_home.png?raw=true "Homepage")
![SG Dialect Dictionary](screenshots/ss_sgdialect_dict.png?raw=true "Dictionary")
![SG Dialect Select Dialect](screenshots/ss_sgdialect_select.png?raw=true "Select Dialect")
![SG Dialect Search](screenshots/ss_sgdialect_dict_search.png?raw=true "Search")

## Contribute

Feel free to join in to make this project a reality!
UI prototype of project: https://www.figma.com/design/sYLSFHz1mMeZYPrg30cTlc/SG-Dialect?node-id=0-1&t=kXFypZyxmL0x1cjU-1

### Project Structure

#### frontend

Frontend is built with Vite React. Images are located within public/images, while the contribute button code is under components. All of the webpages are located within src/pages. Service to modify and display information is located under dictionary.service.js. NavBar code is located in NavBar.jsx. The layout of the website, including the content, the navbar and contribute buttons are located in Layout.jsx. All styling are under index.css.

#### backend

Backend is built with PostgreSQL. Sequelize library is used to type SQL queries using Javascript. Express is used for routing of all requests.
