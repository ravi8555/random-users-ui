    # 👥 Random User Directory - Production Grade React App

    A modern, production-ready React application that fetches and displays random user profiles from the FreeAPI Random Users endpoint. Features a beautiful grid layout, detailed user modals, pagination, and responsive design.

    ## ✨ Features

    ### User Display
    - **User Cards Grid** - Beautiful card layout showing user avatars, names, locations, and contact info
    - **Detailed User Modal** - Click any card to view comprehensive user information
    - **Responsive Design** - Optimized for desktop, tablet, and mobile devices
    - **Loading Skeletons** - Smooth animated placeholders during data fetch
    - **Error Handling** - Graceful error states with retry functionality

    ### Data Presentation
    - **Contact Information** - Email, phone number, cell number
    - **Location Details** - Full address, coordinates, timezone
    - **Personal Info** - Age, date of birth, registration date
    - **Login Credentials** - Username and UUID
    - **Demographics** - Gender, nationality, profile image

    ### User Experience
    - **Pagination** - Browse through 50+ pages of users (500+ total users)
    - **Keyboard Navigation** - Accessible modal with Escape key support
    - **Smooth Animations** - Card hover effects, modal transitions
    - **Image Fallbacks** - Automatic avatar generation if images fail to load
    - **Refresh Functionality** - Reload current page with one click

    ## 🚀 Live Demo

    Once deployed, the application will display random users from around the world with complete profile information.

    ## 📋 API Endpoint Used

    | Endpoint | Method | Description |
    |----------|--------|-------------|
    | `/api/v1/public/randomusers` | GET | Fetch paginated list of random users |

    **Query Parameters:**
    - `page` - Page number (default: 1)
    - `limit` - Results per page (12 in this app)

    **Sample Response Structure:**
    ```json
    {
    "statusCode": 200,
    "data": {
        "page": 1,
        "limit": 10,
        "totalPages": 50,
        "totalItems": 500,
        "data": [{
        "gender": "male",
        "name": { "title": "Mr", "first": "Joseph", "last": "Evans" },
        "location": { "city": "Hastings", "country": "New Zealand" },
        "email": "joseph.evans@example.com",
        "picture": { "large": "https://randomuser.me/api/portraits/men/65.jpg" },
        "dob": { "date": "1968-07-21T10:02:51.768Z", "age": 54 }
        }]
    }
    }

    🛠️ Technologies Used
    React 18 - UI library with hooks and functional components

    Tailwind CSS - Utility-first CSS framework for styling

    Lucide React - Beautiful, consistent icon set

    Vite - Fast build tool and development server

    Custom Hooks - Encapsulated API logic and state management

    📦 Project Structure
    text
    randomuser-app/
    ├── src/
    │   ├── components/
    │   │   ├── UserCard.jsx          # Individual user card display
    │   │   ├── UserDetailModal.jsx   # Detailed user profile modal
    │   │   ├── Pagination.jsx        # Pagination controls
    │   │   ├── LoadingSkeleton.jsx   # Loading state placeholders
    │   │   ├── DetailItem.jsx        # Reusable detail row component
    │   │   └── index.js              # Component exports
    │   ├── hooks/
    │   │   └── useUsers.js           # Custom hook for API logic
    │   ├── utils/
    │   │   └── formatters.js         # Helper functions
    │   ├── App.jsx                   # Main application component
    │   ├── index.css                 # Global styles with Tailwind
    │   └── main.jsx                  # Application entry point
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── README.md
    🏃‍♂️ Getting Started
    Prerequisites
    Node.js (v16 or higher)

    npm or yarn package manager

    Installation
    Clone the repository

    bash
    git clone <your-repo-url>
    cd randomuser-app
    Install dependencies

    bash
    npm install
    Install additional packages

    bash
    npm install lucide-react
    npm install -D tailwindcss postcss autoprefixer
    Start the development server

    bash
    npm run dev
    Build for production

    bash
    npm run build
    Preview production build

    bash
    npm run preview
    💻 Usage Guide
    Browsing Users
    View User Cards - Users appear in a responsive grid layout

    See Basic Info - Each card shows:

    Profile picture

    Full name with title

    Gender badge

    Email address

    Location (city, country)

    Phone number

    Age

    Nationality

    Click for Details - Click any card to open detailed modal with:

    Full location address

    Coordinates and timezone

    Date of birth and registration date

    Login username and UUID

    Contact numbers

    Navigate Pages - Use pagination controls at the bottom

    Refresh - Click "Refresh current page" to reload

    Keyboard Shortcuts
    Escape - Close the user detail modal

    Enter - Open user detail when card is focused

    Tab - Navigate through interactive elements

    🎨 Design Highlights
    Modern Card Design - Glass-morphism effects with hover animations

    Responsive Grid - 4 columns on desktop, 2 on tablet, 1 on mobile

    Gender Badges - Color-coded indicators (blue for male, pink for female)

    Smooth Modal - Backdrop blur with fade-in animation

    Image Fallbacks - Auto-generated avatars using UI Avatars API

    Loading States - Shimmer effect skeletons

    Accessible Focus - Clear focus indicators for keyboard navigation

    🔧 Technical Implementation
    Component Architecture
    Component	Responsibility
    App	Main orchestrator, layout structure
    UserCard	Individual user preview, handles click
    UserDetailModal	Full user profile display, modal logic
    Pagination	Navigation controls, page numbers
    LoadingSkeleton	Placeholder cards during loading
    DetailItem	Reusable detail row with icon
    Custom Hook: useUsers
    javascript
    const {
    users,           // Array of user objects
    loading,         // Boolean loading state
    error,           // Error message if any
    currentPage,     // Current page number
    totalPages,      // Total available pages
    selectedUser,    // Currently selected user for modal
    setSelectedUser, // Function to select/deselect user
    goToPage,        // Navigate to specific page
    refreshCurrentPage // Reload current page
    } = useUsers();
    Utility Functions
    Function	Purpose
    formatDate(dateString)	Convert ISO date to readable format
    calculateAge(dateString)	Calculate age from birth date
    formatLocation(location)	Format address components
    getInitials(name)	Extract initials for avatar fallback
    truncateText(text, maxLength)	Smart text truncation
    📱 Responsive Breakpoints
    Screen Size	Grid Columns	Card Layout
    < 640px	1 column	Full width cards
    640px - 1024px	2 columns	Side-by-side
    1024px - 1280px	3 columns	Three across
    > 1280px	4 columns	Four across
    ⚠️ Important Notes About FreeAPI
    Rate Limits & Constraints
    FreeAPI is a free-tier service with the following limitations:

    Request Rate Limits

    Approx. 10-20 requests per minute per IP

    Exceeding limits may result in HTTP 429 errors

    Wait 1-2 minutes before retrying

    Data Characteristics

    Contains 500+ random user profiles

    Data includes realistic fake information

    Images sourced from Random User API

    CORS Considerations

    FreeAPI supports cross-origin requests

    No authentication required for public endpoints

    Response Times

    May vary between 1-3 seconds during peak usage

    Loading skeletons provide visual feedback

    Recommendations
    ✅ Do:

    Implement proper loading states (already included)

    Cache responses for better performance

    Handle rate limiting gracefully

    ❌ Avoid:

    Rapidly clicking pagination buttons

    Making more than 10 requests in quick succession

    Expecting real-time user updates

    🐛 Troubleshooting
    Common Issues
    Issue: Users not loading

    Solution: Check network tab for CORS errors. FreeAPI supports CORS, but ensure you're not blocking scripts.

    Issue: Images not displaying

    Solution: The app includes fallback avatars using UI Avatars API if images fail.

    Issue: Modal doesn't close

    Solution: Click outside the modal or press Escape key.

    Issue: Slow page navigation

    Solution: FreeAPI's free tier has rate limits. Wait a few seconds between page changes.

    Issue: CSS @tailwind warnings in VS Code

    Solution: Install Tailwind CSS IntelliSense extension or add "css.lint.unknownAtRules": "ignore" to VS Code settings.

    🚧 Future Improvements
    Add search and filter by name, email, or location

    Sort users by name, age, or registration date

    Export user data as CSV/JSON

    Add favorites/saved users with localStorage

    Compare users side-by-side

    Add dark mode toggle

    Infinite scroll as alternative to pagination

    User analytics dashboard

    Print user profile functionality

    Share profile link

    Add user map view with coordinates

    Batch user operations

    📄 License
    This project is open-source and available for educational purposes.

    🙏 Acknowledgments
    FreeAPI for providing the random users endpoint

    Random User API for original user data

    Tailwind CSS for utility-first styling

    Lucide Icons for beautiful icons

    UI Avatars for image fallbacks

