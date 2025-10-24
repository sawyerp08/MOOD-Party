# MOOD Party Website - Image Setup Instructions

## Adding Your Merchandise Images

To replace the placeholder images with your actual product photos, follow these steps:

### 📁 File Structure
```
Website-ApGov/
├── assets/
│   └── images/
│       ├── mood-tshirt.jpg      (Your t-shirt image)
│       ├── mood-shorts.jpg      (Your shorts image) 
│       ├── mood-stein.jpg       (Your beer stein image)
│       ├── mood-candle.jpg      (Your candle image)
│       └── mood-socks.jpg       (Your socks image)
└── pages/
    └── merch.html
```

### 🖼️ Image Requirements

**Recommended Specifications:**
- **Format**: JPG or PNG
- **Dimensions**: 800x800 pixels (square format works best)
- **File Size**: Under 2MB each for fast loading
- **Quality**: High resolution for crisp display

### 📝 Step-by-Step Instructions

1. **Save your product images** to the `assets/images/` folder with these exact names:
   - `mood-tshirt.jpg` - Your navy t-shirt with M.O.O.D design
   - `mood-shorts.jpg` - Your blue shorts with M.O.O.D lettering
   - `mood-stein.jpg` - Your commemorative beer stein
   - `mood-candle.jpg` - Your candle with the beautiful M.O.O.D flag design and ocean sunset scene
   - `mood-socks.jpg` - Your black dress socks

2. **For the candle specifically**: Save the candle image you provided as `mood-candle.jpg` in the `assets/images/` folder. This is the gorgeous candle with the American flag sunset scene and M.O.O.D branding.

3. **Ensure file names match exactly** (case-sensitive on some systems)

4. **Test the website** by opening `index.html` and navigating to the "Official Merch" page

### 🔧 Troubleshooting

**If images don't appear:**
- Check that file names match exactly (including .jpg extension)
- Verify images are saved in the correct `assets/images/` folder
- Try refreshing your browser (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for any error messages

**If images look stretched or cropped:**
- The CSS is set to `object-fit: cover` which crops to fit the container
- For best results, use square images (1:1 aspect ratio)
- Images will automatically scale and crop to fit the 280px height container

### 🎨 Image Optimization Tips

1. **Background removal**: Consider removing backgrounds for a cleaner look
2. **Consistent lighting**: Try to use similar lighting across all product photos
3. **Central positioning**: Place products in the center of the image frame
4. **High contrast**: Ensure good contrast between product and background

### 📱 Responsive Design

Your images will automatically:
- Scale appropriately on mobile devices
- Maintain quality across different screen sizes
- Show hover effects when users mouse over them
- Load with smooth transitions

---

**Note**: This is an educational project for AP Government and Politics. All merchandise is fictional and created for academic demonstration purposes.