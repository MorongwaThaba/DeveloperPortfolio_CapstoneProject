## Project Overview

This project is a JavaScript application that simulates a luxury restaurant experience inspired by Mira Sandton. For this capstone project, I wanted to explore how modern web applications can enhance user decision-making by combining design, user experience, and real-time data.

The concept is built around a common user problem: not knowing what to order. Instead of presenting a full menu, the application asks the user what they are craving and recommends a “chef’s favourite meal.”

While the design is inspired by a real restaurant, the application uses TheMealDB API as a stand-in data source to demonstrate how external APIs can be integrated into real-world user interfaces.

## Key Concepts Demonstrated

- Fetch API usage to retrieve external data from a public API
- Transformation of user input into API-compatible formats
- DOM manipulation to dynamically update the interface
- Event handling for interactive user input
- sessionStorage for managing application state
- JSON handling for storing and retrieving structured data

## UX and Design Approach

The interface is designed to reflect a luxury dining experience, drawing visual inspiration from high-end restaurant branding. From a usability perspective, the application simplifies the decision-making process by guiding users through menu options based on what they are craving, rather than overwhelming them with too many choices.

By asking a single question: “What are you craving?”, it reduces friction and delivers curated recommendations, improving the overall user experience.

## Technical Approach

User input is captured and transformed into a format compatible with TheMealDB API. A fetch request is then made to retrieve matching meals based on the selected ingredient.

A random meal is selected from the API response to simulate a “chef’s recommendation.” Orders are stored in sessionStorage as a JSON array, with each order containing an order number, description, and completion status.
