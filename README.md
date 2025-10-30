# App.jsx

This is the main entry component for the React frontend of the Partice project.

## Imports

- React & useState (from React)
- Main App stylesheet (App.css)
- CardsHolder component (shows the main set of cards/interactions)
- SecondComp component (testimonial/profile shown at the bottom)

## Component Structure

App renders:
- A flex-column container (`.app`) that centers its content and provides spacing.
- CardsHolder: primary card set at the top.
- A `.bott` div at the bottom containing SecondComp, styled for centering and spacing.

## Styling

- See App.css for layout classes controlling widths, colors, centering, and responsive spacing.

## Notes

- Color palette suggestions (F4F4F4, 2353FF, 2353FE) are in header comments for later use.
- Designed for clean separation of main content and testimonial/profile area.
- To update testimonials or user images, edit `SecondComp` component.
