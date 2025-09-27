# React Movie App with Hooks

## Overview
This project demonstrates creating a movie application using React hooks where users can display their favorite movies or TV shows, add new movies, and filter them by title and rating.

## Instructions

### 1. Create React App
```bash
npx create-react-app react-movie-app-hooks
cd react-movie-app-hooks
```

### 2. Required Components to Create

#### MovieCard Component
- Displays individual movie information
- Shows movie title, description, poster image, and rating
- Receives movie data as props

#### MovieList Component
- Container for all MovieCard components
- Maps through movies array and renders MovieCard for each movie
- Handles the display of filtered movies

#### Filter Component
- Provides filtering functionality for movies
- Allows filtering by:
  - **Title**: Search movies by name
  - **Rating**: Filter movies by rating value
- Uses React hooks for state management

### 3. Movie Data Structure
Each movie object should contain:
```javascript
{
  title: "Movie Title",
  description: "Movie description or synopsis",
  posterURL: "URL to movie poster image",
  rating: 8.5 // Numeric rating value
}
```

### 4. Required Functionality

#### Add New Movie
- **addMovie function** should be implemented inside App.js
- User should be able to add a new movie
- Form or modal to input movie details
- Add movie to the existing movies list
- Use React hooks (useState) to manage movie list state

#### Filter Movies
- **Title Filter**: Search movies by title (case-insensitive)
- **Rating Filter**: Filter movies by minimum rating
- Real-time filtering as user types/selects
- Use React hooks (useState) for filter state

### Project Structure
```
src/
├── components/
│   ├── MovieCard.js       (Individual movie display)
│   ├── MovieList.js       (Movies container)
│   ├── Filter.js          (Filtering functionality)
│   └── AddMovie.js        (Add new movie form - optional)
├── App.js                 (Main component)
├── App.css               (Styling)
└── index.js              (Entry point)
```

### Key Features to Implement
- ✅ Display favorite movies/TV shows
- ✅ MovieCard component for individual movie presentation
- ✅ MovieList component for movies container
- ✅ Filter component with title and rating filters
- ✅ Add new movie functionality
- ✅ React hooks implementation (useState, useEffect)
- ✅ Real-time filtering capability
- ✅ Responsive movie card layout

### React Hooks to Use
- **useState**: For managing movies list, filter states, form inputs
- **useEffect**: For side effects (optional - could be used for local storage)
- **Custom Hooks**: Optional - for reusable filtering logic

### Sample Movie Data
```javascript
const initialMovies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    description: "Two imprisoned...",
    posterURL: "https://example.com/poster1.jpg",
    rating: 9.3
  },
  {
    id: 2,
    title: "The Godfather",
    description: "The aging patriarch...",
    posterURL: "https://example.com/poster2.jpg",
    rating: 9.2
  }
];
```

### Running the Project
```bash
npm start
```

The application will run on `http://localhost:3000`

## Key Concepts Demonstrated
- **React Hooks**: useState and useEffect for state management
- **Component Composition**: Breaking app into reusable components
- **Props**: Passing data between components
- **Event Handling**: Form submissions and user interactions
- **Array Methods**: Filtering and mapping arrays
- **Conditional Rendering**: Showing filtered results
- **Form Management**: Adding new movies with controlled inputs

## Functionality Requirements
1. **Display Movies**: Show all movies in a card layout
2. **Add Movie**: Form to add new movies with all required attributes
3. **Title Filter**: Search functionality for movie titles
4. **Rating Filter**: Filter movies by minimum rating
5. **Combined Filtering**: Both filters working together

## Learning Objectives
After completing this project, you will understand:
- How to use React hooks for state management
- How to create reusable components
- How to implement filtering functionality
- How to handle form submissions in React
- How to manage arrays of data in state
- How to pass data and functions between components

## Optional Enhancements
- Local storage to persist movies
- Edit/delete movie functionality
- Genre filtering
- Sort movies by rating or title
- Movie details modal
- Responsive design with CSS Grid/Flexbox
