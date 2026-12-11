# Guidon Website

A beautiful, responsive website for Guidon built with modern web standards and accessibility in mind.

## 🎨 Brand Identity

### Fonts
- **Headings**: Barlow Condensed, uppercase (the logo is a separate wordmark image)
- **Body Text**: Source Serif / Merriweather (serif)

## Deploying
- Hosted on Vercel (free Hobby plan). Every push to `main` deploys to production at guidon.faith.
- The repository must stay **public**: on the Hobby plan Vercel blocks deploys of private-repo commits by anyone other than the account owner.
- Redirects (`/adams`, `/hill`, `/board`, ...) live in `vercel.json`. The Board page is hidden for now (redirects to About), not deleted.
- When CSS/JS changes, bump the `?v=` cache-bust on every page; when replacing an image, give it a new filename (`/assets` is cached for a year).

### Color Palette
- **Deep Crimson**: `#5E1616` - Primary accent color
- **Midnight Blue-Black**: `#080E21` - Headers and navigation
- **Antique Gold**: `#C4A747` - Call-to-action buttons and highlights
- **Eerie Black**: `#1E1E1E` - Body text
- **Light Parchment**: `#FAF3E3` - Background color

## 🚀 Features

### ✅ Completed
- **Mobile-First Responsive Design** - Optimized for all screen sizes
- **Modern Navigation** - Fixed header with smooth scrolling
- **Hero Section** - Compelling introduction with call-to-action
- **Mission Statement** - Dedicated section for ministry purpose
- **Social Media Integration** - Footer links to connect with community
- **Accessibility Features** - Proper focus states and semantic HTML
- **Performance Optimized** - Debounced scroll handlers and efficient code

### 🔧 Technical Features
- **CSS Grid & Flexbox** - Modern layout techniques
- **CSS Custom Properties** - Consistent color management
- **Intersection Observer** - Smooth animations and performance
- **Mobile Navigation** - Hamburger menu for mobile devices
- **Smooth Scrolling** - Enhanced user experience
- **Cross-Browser Compatibility** - Works on all modern browsers

## 📁 Project Structure

```
/Users/stevenadams/🚩 Guidon/Website/
├── index.html          # Main homepage
├── css/
│   └── styles.css      # Main stylesheet with mobile-first approach
├── js/
│   └── script.js       # Interactive functionality
└── README.md           # This documentation file
```

## 🎯 Navigation Structure

The website includes the following navigation sections:
- **Home** - Hero section and main landing
- **About** - (Ready for future content)
- **Our Mission** - Ministry purpose and vision
- **Get Involved** - (Ready for future content)
- **Contact** - (Ready for future content)

## 🔄 Future Enhancements

The website is built with a clean, extensible structure that makes it easy to add:

### Ready to Implement
- Additional pages (About, Get Involved, Contact)
- Blog/News section
- Event calendar
- Photo galleries
- Donation integration
- Contact forms
- Newsletter signup

### Technical Improvements
- Content Management System integration
- SEO optimization
- Analytics integration
- Performance monitoring
- Progressive Web App features

## 🛠️ Customization

### Adding New Pages
1. Create new HTML files following the same structure as `index.html`
2. Update navigation links in all pages
3. Add corresponding styles in `styles.css`

### Updating Content
- **Hero Section**: Edit the `.hero-content` section in `index.html`
- **Mission Statement**: Update the `.mission-text` content
- **Social Media**: Replace placeholder links with actual URLs in `script.js`
- **Donation Button**: Update the donation handler in `script.js`

### Styling Changes
- **Colors**: Modify CSS custom properties in `:root` selector
- **Fonts**: Update Google Fonts links and font-family declarations
- **Layout**: Adjust container max-widths and spacing variables

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: 480px and below
- **Tablet**: 768px and below
- **Desktop**: 769px and above
- **Large Desktop**: 1200px max-width container

## ⚡ Performance Features

- **Optimized Images**: Ready for lazy loading implementation
- **Debounced Scroll Handlers**: Smooth performance on scroll
- **Efficient CSS**: Mobile-first approach reduces unused styles
- **Minimal JavaScript**: Only essential functionality included

## 🎨 Design Principles

- **Mobile-First**: Designed for mobile devices, enhanced for desktop
- **Accessibility**: Proper contrast ratios, focus states, and semantic HTML
- **Typography**: Clear hierarchy with brand-appropriate fonts
- **Visual Hierarchy**: Strategic use of color and spacing
- **User Experience**: Intuitive navigation and clear call-to-actions

---

**Built with ❤️ for Guidon**  
*Serving with Purpose, Leading with Faith*
