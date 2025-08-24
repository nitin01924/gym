# GT-Fitness Gym Website

A modern, responsive gym website with enhanced features and interactive elements.

## 🚀 Features

### Core Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Dark theme with glassmorphism effects and smooth animations
- **Interactive Navigation**: Smooth scrolling and dynamic navbar effects
- **Contact Form**: Functional contact form with validation and notifications

### Enhanced Sections
- **Hero Section**: Animated content with call-to-action buttons
- **Programs Section**: Showcase of fitness programs with detailed descriptions
- **Transformations**: Before/after results with statistics and testimonials
- **Testimonials**: Interactive carousel with navigation controls
- **Pricing Plans**: Three-tier pricing with hover effects
- **Contact Section**: Complete contact information and form

### Interactive Elements
- **Video Modal**: Click video buttons to see a modal (placeholder for future video integration)
- **Testimonials Carousel**: Auto-advancing with manual navigation
- **Scroll-to-Top Button**: Appears when scrolling down
- **Loading Animations**: Smooth image loading and section animations
- **Form Validation**: Real-time form validation with user feedback
- **Notification System**: Success/error messages for user interactions

### Technical Enhancements
- **Performance Optimized**: Efficient CSS and JavaScript
- **Accessibility**: ARIA labels, keyboard navigation, and focus states
- **Mobile-First**: Responsive design with touch-friendly interactions
- **Cross-Browser Compatible**: Works on all modern browsers

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **CSS Grid & Flexbox**: Modern layout techniques
- **CSS Animations**: Smooth transitions and keyframe animations

## 📁 File Structure

```
public/
├── index.html          # Main HTML file
├── style.css           # Main stylesheet with all enhancements
├── script.js           # Enhanced JavaScript functionality
├── hero.css            # Hero section specific styles
├── habits.css          # Habits section styles
├── sections.css        # General section styles
├── sections-mobile.css # Mobile-specific styles
├── images/             # Website images
├── icons/              # Social media icons
└── fonts/              # Custom fonts
```

## 🎨 Design Features

### Color Scheme
- **Primary**: #b71c1c (Red)
- **Secondary**: #d32f2f (Lighter Red)
- **Background**: Dark gradient with glassmorphism
- **Text**: White and light gray for readability

### Typography
- **Primary Font**: Montserrat
- **Secondary Font**: Cambria (for logo)
- **Responsive**: Font sizes adjust for different screen sizes

### Animations
- **Fade-in effects**: Elements animate in as they come into view
- **Hover effects**: Interactive elements respond to user interaction
- **Smooth transitions**: All state changes are animated
- **Loading animations**: Images and content load smoothly

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 390px

## 🚀 Getting Started

1. Clone or download the project files
2. Open `public/index.html` in a web browser
3. For development, use a local server for best experience

## 🔧 Customization

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add corresponding CSS in `style.css`
3. Add any JavaScript functionality in `script.js`

### Modifying Colors
Update the CSS custom properties in `style.css`:
```css
:root {
    --primary-color: #b71c1c;
    --secondary-color: #d32f2f;
    --background-dark: #111;
    --text-light: #fff;
    --text-muted: #ccc;
}
```

### Adding Animations
Use the existing animation classes or create new ones:
```css
.animate-in {
    animation: slideUp 0.6s ease forwards;
}
```

## 📞 Contact

For questions or support, use the contact form on the website or reach out to:
- Email: info@gt-fitness.com
- Phone: +1 (555) 123-4567

## 📄 License

This project is open source and available under the MIT License.

---

**Note**: This is a frontend-only website. For production use, you'll need to:
- Set up a backend server for form handling
- Integrate with a database for member management
- Add payment processing for memberships
- Implement user authentication
- Add real video content
- Optimize images for web
