# Sneh Basera component guide

Routes are registered in [App.jsx](../App.jsx). Start with the page file below to see the order of its sections.

| Route | Page file |
| --- | --- |
| `/` | [HomePage/HomePage.jsx](HomePage/HomePage.jsx) |
| `/rooms` | [Room/RoomsPage.jsx](Room/RoomsPage.jsx) |
| `/dining` | [Dining/DiningPage.jsx](Dining/DiningPage.jsx) |
| `/meditation` | [Meditation/MeditationPage.jsx](Meditation/MeditationPage.jsx) |
| `/contact` | [ContactUs/ContactPage.jsx](ContactUs/ContactPage.jsx) |
| `/journal` | [Journal/JournalPage.jsx](Journal/JournalPage.jsx) |
| `/journal/:slug` | [JournalArticle/JournalArticlePage.jsx](JournalArticle/JournalArticlePage.jsx) |
| `/reviews` | [Reviews/ReviewsPage.jsx](Reviews/ReviewsPage.jsx) |
| Unmatched URL | [NotFound/NotFoundPage.jsx](NotFound/NotFoundPage.jsx) |

## Where to edit

- Each page keeps section components and their matching CSS in `sections/`.
- [HomePage/previews](HomePage/previews) contains the short introductions on the homepage. The journal grid and review showcase are reused from their own page folders.
- [Layout](Layout) contains the site header, brand, footer and gallery. [Layout/Resort](Layout/Resort) provides the banner and layout shared by Rooms and Dining.
- [data](../data) contains shared room details, resort photos, contact information and journal content. [hooks](../hooks) contains reusable React hooks.
