# 💕 Valentine's Day Interactive Website - React + Tailwind CSS

A delightful, interactive Valentine's Day website built with **React**, **Vite**, and **Tailwind CSS**. Features an impossible-to-click "No" button and a beautiful heart rain animation. Perfect for creating a memorable Valentine's Day surprise!

## ✨ Features

- **Modern React Architecture**: Built with React 18 and functional components with hooks
- **Tailwind CSS Styling**: Beautiful, responsive design with utility-first CSS
- **Escaping No Button**: The "No" button moves away when you try to hover over it, making it impossible to click
- **Heart Rain Animation**: Beautiful falling hearts animation when "Yes" is clicked
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop devices
- **Smooth Animations**: 60fps GPU-accelerated animations for a delightful experience
- **Accessible**: Keyboard navigation, ARIA labels, and reduced motion support
- **Easy to Customize**: Component-based architecture for easy personalization

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone or Download** this repository
   ```bash
   git clone <your-repo-url>
   cd valentines-day
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload when you make changes

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization Guide

### 1. Changing Text Content

Edit the component files in the [`src/components/`](src/components/) directory:

**Hero Section** ([`src/components/HeroSection.jsx`](src/components/HeroSection.jsx)):
```jsx
<h1>💖 A Special Valentine's Message 💖</h1>
<p>You make every day feel like Valentine's Day</p>
```

**Question** ([`src/components/QuestionSection.jsx`](src/components/QuestionSection.jsx)):
```jsx
<h2>Will you be my Valentine? 💕</h2>
```

**Success Message** ([`src/components/SuccessSection.jsx`](src/components/SuccessSection.jsx)):
```jsx
<h2>🎉 Yay! You've made me the happiest person! 💕</h2>
<p>I can't wait to celebrate with you! ❤️</p>
```

### 2. Replacing GIFs/Images

Edit the images array in [`src/components/GallerySection.jsx`](src/components/GallerySection.jsx):

```jsx
const images = [
  {
    src: 'https://your-image-url.com/image1.jpg',
    alt: 'Special memory 1',
    delay: 'animate-delay-100'
  },
  // Add more images...
];
```

**Options for adding your own images:**

**Option A: Use Image URLs**
- Upload your images to an image hosting service (Imgur, Cloudinary, etc.)
- Replace the `src` attribute with your image URL

**Option B: Use Local Files**
1. Add your images to the `public/` folder (e.g., `public/images/`)
2. Update the `src` attribute:
   ```jsx
   src: '/images/your-image.jpg'
   ```

**Recommended Image Specifications:**
- Size: 400x400px (square format works best)
- Format: JPG, PNG, or GIF
- File size: Under 1MB per image for optimal loading

### 3. Changing Colors

Edit the Tailwind configuration in [`tailwind.config.js`](tailwind.config.js):

```js
theme: {
  extend: {
    colors: {
      'primary-pink': '#FF69B4',    // Main pink color
      'light-pink': '#FFB6C1',      // Light pink background
      'primary-red': '#FF0000',     // Red accents
      'crimson': '#DC143C',         // Crimson for headings
    },
  },
}
```

**Popular Color Schemes:**

**Classic Valentine:**
```js
'primary-pink': '#FF69B4',
'light-pink': '#FFB6C1',
'crimson': '#DC143C',
```

**Elegant Purple:**
```js
'primary-pink': '#9B59B6',
'light-pink': '#E8DAEF',
'crimson': '#8E44AD',
```

**Soft Pastel:**
```js
'primary-pink': '#FFB6D9',
'light-pink': '#FFF0F5',
'crimson': '#FF85B3',
```

### 4. Adjusting Animations

Edit the constants in [`src/components/HeartRain.jsx`](src/components/HeartRain.jsx):

```jsx
const HEART_COUNT = 75;              // Number of hearts (20-100 recommended)
const ANIMATION_DURATION = 8000;     // Duration in milliseconds
```

**Animation Tips:**
- **More hearts**: Increase `HEART_COUNT` (may impact performance on older devices)
- **Faster animation**: Decrease `ANIMATION_DURATION`
- **Custom animations**: Edit keyframes in [`tailwind.config.js`](tailwind.config.js)

### 5. Changing Fonts

The website uses Google Fonts (Pacifico and Poppins). To change fonts:

1. Update the import in [`src/index.css`](src/index.css):
   ```css
   @import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
   ```

2. Update the Tailwind config in [`tailwind.config.js`](tailwind.config.js):
   ```js
   fontFamily: {
     'pacifico': ['YourFont', 'cursive'],
     'poppins': ['YourBodyFont', 'sans-serif'],
   },
   ```

**Recommended Font Combinations:**
- **Romantic**: Pacifico + Poppins (current)
- **Elegant**: Dancing Script + Lato
- **Modern**: Montserrat + Open Sans
- **Playful**: Fredoka One + Nunito

## 📁 Project Structure

```
valentines-day/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── HeroSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── QuestionSection.jsx
│   │   ├── SuccessSection.jsx
│   │   ├── Footer.jsx
│   │   └── HeartRain.jsx
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles with Tailwind
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
└── README.md             # This file
```

## 📱 Responsive Design

The website automatically adapts to different screen sizes:

- **Mobile** (< 768px): Single column layout, optimized touch interactions
- **Tablet** (768px - 1024px): Two-column gallery grid
- **Desktop** (> 1024px): Three-column gallery grid, full animations

## 🌐 Deployment Options

### Option 1: Vercel (Recommended for Vite)

1. Sign up at [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Vercel auto-detects Vite configuration
4. Deploy with one click
5. Get automatic HTTPS and custom domain support

### Option 2: Netlify

1. Sign up at [netlify.com](https://www.netlify.com)
2. Build your project: `npm run build`
3. Drag and drop the `dist` folder
4. Your site is live instantly!

### Option 3: GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Update `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```
4. Run: `npm run deploy`

### Option 4: Local Sharing

1. Build the project: `npm run build`
2. Share the `dist` folder
3. The recipient can serve it with any static server

## ✅ Testing Checklist

Before sharing your website, test the following:

### Functionality
- [ ] No button moves away on hover (desktop)
- [ ] No button moves away on touch (mobile)
- [ ] Yes button triggers heart rain animation
- [ ] Success message appears after clicking Yes
- [ ] All images/GIFs load correctly
- [ ] No console errors (press F12 to check)

### Responsive Design
- [ ] Test on mobile phone (< 768px)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on desktop (> 1024px)
- [ ] All text is readable on all devices
- [ ] Buttons are easy to interact with on mobile

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)

### Performance
- [ ] Page loads in under 3 seconds
- [ ] Animations run smoothly (60fps)
- [ ] No lag when moving No button
- [ ] Heart rain animation performs well

## 🔧 Troubleshooting

### Issue: Development server won't start
**Solution**: 
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 16 or higher

### Issue: Images don't load
**Solution**: 
- Verify image URLs are correct
- Check that local image files are in the `public/` folder
- Ensure image file names match exactly (case-sensitive)

### Issue: Animations are choppy
**Solution**:
- Reduce `HEART_COUNT` in [`src/components/HeartRain.jsx`](src/components/HeartRain.jsx)
- Close other browser tabs
- Test on a different device

### Issue: Tailwind styles not applying
**Solution**:
- Ensure [`tailwind.config.js`](tailwind.config.js) content paths are correct
- Check that [`src/index.css`](src/index.css) has Tailwind directives
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: Build fails
**Solution**:
- Check for console errors
- Ensure all imports are correct
- Run `npm install` to ensure all dependencies are installed

## 🎯 Performance Targets

- **Load Time**: < 3 seconds
- **Animation FPS**: 60fps
- **Bundle Size**: ~150-200 KB (gzipped)
- **Lighthouse Score**: 90+ on all metrics

## 🌟 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## 💡 Tips for Best Results

1. **Test before sharing**: Always test on multiple devices
2. **Optimize images**: Compress images to reduce file size
3. **Personalize content**: Make it unique to your relationship
4. **Choose the right moment**: Share when your Valentine can fully enjoy it
5. **Have a backup plan**: Save a screenshot in case of technical issues

## 🤝 Contributing

Feel free to fork this project and make it your own! Some ideas for enhancements:

- Add background music
- Include a photo slideshow
- Add more interactive elements
- Create different themes
- Add a countdown timer
- Add confetti animation

## 📄 License

This project is free to use and modify for personal purposes. Share the love! 💕

## 🎉 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Google Fonts** - Typography

---

**Made with ❤️ for Valentine's Day**

*Remember: The best Valentine's gift is the thought and effort you put into it!*
