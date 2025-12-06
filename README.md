# Chilliz Restaurant Website

A premium, modern, high-impact website for Chilliz Restaurant with Uttarakhand cultural elements.

## 🌟 Features

- **Premium Dark Theme Design** with warm accents and neon-style highlights
- **Uttarakhand Cultural Integration** with Aipan patterns and traditional motifs
- **Fully Responsive** - works perfectly on mobile, tablet, and desktop
- **Party Hall Booking System** with WhatsApp integration
- **3 Branch Locations** with individual menus and contact information
- **Signature Dishes Showcase** with beautiful image cards
- **Google Maps Integration** for all branches
- **Smooth Animations** and modern UI/UX

## 📂 File Structure

```
shashank/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── menus/             # PDF menu files folder
│   ├── Table-Menu.pdf      # Add your Ara Ghar table menu here
│   ├── NonVeg-Menu.pdf     # Add your Dharampur non-veg menu here
│   └── Menu-2025.pdf       # Add your Patel Nagar 2025 menu here
└── README.md          # This file
```

## 🚀 Setup Instructions

### Step 1: Add Your PDF Menus

Place your PDF menu files in the `menus/` folder with these exact names:
- `Table-Menu.pdf` - Ara Ghar Branch menu
- `NonVeg-Menu.pdf` - Dharampur Branch non-veg menu
- `Menu-2025.pdf` - Patel Nagar Branch 2025 menu

### Step 2: Open the Website

Simply open `index.html` in your web browser to view the website locally.

### Step 3: Customize (Optional)

#### Update Contact Information:
Edit `index.html` to update:
- Branch addresses (search for "Ara Ghar, Haldwani")
- Phone numbers (already set to your numbers)
- Opening hours
- Google Maps embeds (replace with actual location coordinates)

#### Customize Colors:
Edit `styles.css` root variables:
```css
:root {
    --primary-color: #ff4757;      /* Main red color */
    --secondary-color: #ffa502;    /* Orange accent */
    --accent-neon: #00d9ff;        /* Cyan highlights */
}
```

## 📱 Key Features Explained

### Party Hall Booking
- Form validates all required fields
- Automatically sends booking details via WhatsApp to the selected branch
- Shows all features: AC Hall, Catering, Decorations, Music, etc.
- Capacity: 20-120 guests

### WhatsApp Integration
The booking form sends formatted messages to:
- **Ara Ghar:** 7060481725
- **Dharampur:** 8445566466
- **Patel Nagar:** 8791096125

### Sticky Mobile Button
On mobile devices, a floating "Book Hall" button stays visible for easy access.

## 🎨 Design Elements

### Uttarakhand Cultural Touch
- Aipan pattern decorative elements
- Traditional red-white pattern strips
- Hill-inspired gradient backgrounds
- Temple and mountain iconography

### Modern Restaurant Aesthetics
- Dark premium theme
- High-contrast design
- Neon accent lighting effects
- Smooth hover animations
- Professional food photography integration

## 📞 Branch Contact Information

**Ara Ghar Branch**
- Phone: 7060481725
- Hours: 11:00 AM - 11:00 PM

**Dharampur Branch**
- Phone: 8445566466
- Hours: 11:00 AM - 11:00 PM

**Patel Nagar Branch**
- Phone: 8791096125
- Hours: 11:00 AM - 11:00 PM

## 🌐 Deployment

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in repository settings
4. Your site will be live at `username.github.io/repository-name`

### Option 2: Netlify (Free)
1. Create account at netlify.com
2. Drag and drop the entire folder
3. Get instant hosting with custom domain support

### Option 3: Traditional Web Hosting
Upload all files to your web hosting via FTP/cPanel

## 🔧 Technical Details

- **No Build Process Required** - Pure HTML, CSS, and JavaScript
- **No Dependencies** - Uses CDN for fonts and icons
- **Fast Loading** - Optimized images and minimal code
- **SEO Friendly** - Semantic HTML structure
- **Accessibility** - ARIA labels and keyboard navigation support

## 📝 Updating Content

### Add New Signature Dishes
Find the `.dishes-grid` section in `index.html` and add:
```html
<div class="dish-card">
    <div class="dish-image">
        <img src="IMAGE_URL" alt="Dish Name">
        <div class="dish-overlay">
            <span class="dish-type">Veg/Non-Veg/Chinese</span>
        </div>
    </div>
    <div class="dish-info">
        <h3>Dish Name</h3>
        <p>Description</p>
    </div>
</div>
```

### Change Hero Tagline
Edit line with class `title-subtitle` in `index.html`

### Update Social Media Links
Find `.social-links` in footer section and update href values

## 💡 Tips

1. **Image Quality:** Use high-resolution food images (minimum 800x600px)
2. **PDF Size:** Compress PDFs to under 2MB for faster loading
3. **Mobile Testing:** Always test on actual mobile devices
4. **Regular Updates:** Keep menus and contact information current

## 🎯 Browser Compatibility

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers (iOS Safari, Chrome Android)

## 📧 Support

For technical support or customization requests, contact your web developer.

---

**Built with ❤️ for Chilliz Restaurant - Uttarakhand's Finest**

*Taste That Hits Different* 🌶️
