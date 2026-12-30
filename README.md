# LearnLoop Consent Screen

A small React and Vite demo for a fictional learning app.

## How it works

- The consent page starts with three unchecked options. Email offers and parent sharing are optional.
- I used useState to track the checkbox values and the current page.
- handleSubmit saves the selections and opens My choices.
- My choices shows each selection and lets the user turn it off with a confirmation.
- The full notice explains each option. Choices are saved in localStorage in the browser. This demo has no backend.
- I used AI to help write and debug the React code and CSS. I checked the consent, withdrawal and mobile screens.

## Run locally

1. Run npm install.
2. Run npm run dev.
3. Open the local URL shown in the terminal.

## What I would improve

I would improve keyboard focus when switching pages.

## Screenshots

- [Desktop consent screen](screenshots/desktop-consent.png)
- [My choices](screenshots/my-choices.png)
- [Mobile consent screen at 360px](screenshots/mobile-360px.png)
