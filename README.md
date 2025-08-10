# VitaBoost Fitness Landing Page

A high-converting, single-page React application for VitaBoost Fitness - a vibrant, high-energy fitness studio specializing in HIIT classes, strength training, yoga, and personalized coaching.

## 🚀 Features

- **Conversion-Optimized Design**: Multiple clear CTAs focused on 7-day free trial
- **Smooth Animations**: GSAP with ScrollTrigger for engaging user experience
- **Fully Responsive**: Mobile-first design with Tailwind CSS
- **Performance Optimized**: Fast loading times and smooth interactions
- **Modern Tech Stack**: React, Tailwind CSS, GSAP

## 🎨 Design Highlights

- **Color Scheme**: Orange (#FF6600) primary for energy, white for brightness
- **Typography**: Poppins for headlines, Open Sans for body text
- **Animations**: Subtle yet captivating GSAP animations with ScrollTrigger
- **Responsive**: Optimized for all device sizes

## 📋 Sections

1. **Header**: Sticky navigation with prominent CTA
2. **Hero**: Compelling headline with dual CTAs and trust indicators
3. **Services**: Grid of 6 high-energy fitness services
4. **About**: Stats counter animation with company story
5. **Testimonials**: Social proof with member success stories
6. **CTA**: Main conversion section with signup form
7. **Footer**: Company information and links
8. **Modals**: Video modal and signup modal
9. **Floating CTA**: Persistent conversion button

## 🛠️ Tech Stack

- **React 18**: Functional components with hooks
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **GSAP**: Professional-grade animations with ScrollTrigger
- **Heroicons**: Beautiful SVG icons
- **Responsive Design**: Mobile-first approach

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd "Landing page"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js          # Sticky navigation
│   ├── Hero.js            # Main hero section
│   ├── Services.js        # Services grid
│   ├── About.js           # About section with stats
│   ├── Testimonials.js    # Customer testimonials
│   ├── CTA.js             # Main call-to-action
│   ├── Footer.js          # Footer section
│   ├── VideoModal.js      # YouTube video modal
│   ├── SignupModal.js     # Signup form modal
│   └── FloatingCTA.js     # Floating CTA button
├── App.js                 # Main app component
├── index.js               # Entry point
└── index.css              # Global styles and Tailwind
```

## 🎯 Conversion Features

- **Multiple CTAs**: "Start Free Trial" buttons throughout the page
- **Urgency Elements**: Limited time offers and spot availability
- **Social Proof**: Stats, testimonials, and trust indicators
- **Benefit-Driven Headlines**: Focus on energy and transformation
- **Smooth User Experience**: Seamless animations and interactions
- **Mobile Optimization**: Perfect experience on all devices

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🎬 Animations

All animations are powered by GSAP and include:

- **Header**: Fade-in on load
- **Hero**: Staggered text animations and image slide-in
- **Services**: Cards fade-up on scroll
- **About**: Stats counter animation and parallax effects
- **Testimonials**: Staggered card animations
- **General**: Hover effects and micro-interactions

## 🔧 Customization

### Colors
Update the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: '#FF6600',    // Change primary orange
  secondary: '#FFFFFF',  // Change secondary white
  accent: '#333333',     // Change accent gray
}
```

### Content
- Update text content in each component file
- Replace placeholder images with your own
- Modify form submission logic in modals

### Animations
- Adjust GSAP animations in component `useEffect` hooks
- Modify timing and easing in animation configurations

## 📞 Contact & Support

For questions about implementation or customization:

- **Email**: hello@vitaboostfitness.com
- **Phone**: (555) 123-VITA

## 📄 License

This project is created for VitaBoost Fitness. All rights reserved.

---

**Ready to boost your fitness business? Start converting visitors into members today!** 🚀
