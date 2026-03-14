# Initial Decisions

- First read through the entire document to figure out what features to create.

- Deicded to go with the two page appraoch so that I can include router.

- Since free UI components are allowed, I decided to use a UI library called Ant Desing. This UI library povides a lot of pre-built components which I need in this applicaiton and will help me save time. (Plus I wanted to use it as well)

- The main grid, timeline and event form components are resuable throughout the app. (Need to be provided with the correct prop).

- Decided to go with the page approach. Where each route will have a page. That page component ill be th parent component which will fetch the data and will pass it on to the child components.

- Thought about using a mock free api online to get event data but realised that I will not be able to add or update it so went with a local file approach to save the event data.

- I use TailwindCSS in most projects but for this one I decided to use CSS. (No concrete reason, just wanted to)

- Decided to create a interface folder which will include all the interfaces I will use throughout the app. In seperate files ofcourse.

- Decided to create a utilities folder which will have helper functions for the reusable components.

# Work Progress

- Created a layout.tsx to keep a sinple layout of header and content.

- Created routes for each page.

- Created pages. Grid Page and Timeline Page.

- First worked on the Grid Page.

- Create the components folder which will include the reusable componet files.

- Started workign on the grid component.

- Used ant desing library documenation for an example of a table and then tried to implement the same logic in my Grid component.

- During the start I wanted to create a column config, so I used some mock product data to create simple columns

- Added sorting functions.

- Added filtering functions.

- Added column drop down to hide/and show columns.

- After initial gird was ready then I moved to the Timeline component.

- Created mock event data for this.

- Started to create a simple Timeline component.

- Created mapper functions to group events based on their date.

- Added ability to be able to move focus between events.

- Added screen reader required fields within the component.

- After that created form component.

- Created the form to add/edit event data with all fileds and some validation.

- Added ability to fcous on first error when form invalid.

- Added alert when form succesfully finishes.

- Deleted the form page and injected the eventForm in a modal within the timeline page.

- Added new event button and linked it with modal.

- After main features were tested to be working then I added a edit button on each card.

- Clicking on this will open the form moal but with the vevent selected so that it can be updated.

- States are managed in redux.

- Which ever page loads first will try and get the state from store. If it will not exist then it will fetch from the mockData file and then set it to the store. This is a long about way of doing it but serves as an example of how data can be added when dealing with GET API's.

# Decision Changes

- Initially decided not to use redux as the application was really small but then realised it would be a good place to store data since multiple components are using it.

- Initially created three pages (Grid, Timeline and Form) but later realised that form page is not needed and the eventform can be rendered inside a modal.

- Created the useEventData hook very late. It gets the data from the store and also gives boolean varaibles to determine which sate the data fetch should be in.

- The useHook and redux are overkill for this application but serve as a good example of how redux can provide nice state management with reusable hooks.

- In the components folder I wanted to keep single file components but soon the components grew big so I split them up and created a golder for each reusable component with oneword file names for parent reusable components.

# Lingering thoughts

- Can the fixed type of EventType be removed from the grid component. The component is able to take any flatobject form and be able to dynamically generate columns from it. Since using typescipt have binded it tightly to the type of EventType. Attaching a generic type would be great that way th component will be able to function with and flat object data.