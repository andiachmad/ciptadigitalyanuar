# 🔧 Low FPS Troubleshooting Guide

## 🎯 What I Fixed

### 1. **Removed `backdrop-blur` from Header** ⭐ MOST IMPORTANT
- **Problem**: `backdrop-blur` is one of the most expensive CSS properties
- **Impact**: Can reduce FPS by 50% or more during scrolling
- **Solution**: Replaced with solid `bg-neutral-primary` background
- **Performance Gain**: +20-40 FPS expected

### 2. **Added FPS Monitor**
- **Location**: Top-right corner (green box)
- **Usage**: Automatically shows in dev mode
- **Color Coding**:
  - 🟢 Green (55+ FPS) = Good
  - 🟡 Yellow (30-54 FPS) = Moderate
  - 🔴 Red (<30 FPS) = Bad

### 3. **Optimized Universal Selector**
- **Before**: Applied perspective to ALL elements (very expensive)
- **After**: Only apply necessary backface-visibility
- **Impact**: Reduced GPU memory usage

### 4. **Added Passive Scroll Optimization**
- **Added**: `touch-action: pan-y`
- **Benefit**: Enables passive scroll listeners (major performance boost)

---

## 🧪 How to Test FPS Now

1. **Refresh your browser** (Ctrl+Shift+R for hard refresh)
2. **Look for the green FPS counter** in the top-right corner
3. **Scroll up and down**
4. **Check the FPS value**:
   - Target: **55-60 FPS** (on 60Hz display)
   - Target: **120-144 FPS** (on high refresh rate display)

---

## 🚨 Common Reasons for Low FPS

### A. **Development vs Production**
**Problem**: Dev mode is MUCH slower (HMR, source maps, etc.)

**Test in Production**:
```bash
npm run build
npm run preview
```

Expected improvement: **+10-20 FPS**

### B. **Browser Hardware Acceleration Disabled**

**Chrome/Edge**:
1. Go to `chrome://settings`
2. Search "hardware acceleration"
3. Enable "Use hardware acceleration when available"
4. Restart browser

**Firefox**:
1. Go to `about:preferences`
2. Search "performance"
3. Uncheck "Use recommended performance settings"
4. Check "Use hardware acceleration when available"

### C. **Large/Unoptimized Images**

Check your hero image size:
```bash
# In PowerShell
Get-Item "src/assets/HeroBgV7.jpg" | Select-Object Name, Length
```

**Recommendations**:
- Hero image should be **<500KB**
- Use WebP format
- Compress images (TinyPNG, Squoosh.app)

### D. **Other Browser Extensions**

**Disable extensions and test**:
- Open Incognito/Private window
- Test FPS there
- If better → Re-enable extensions one by one

### E. **Windows Power Settings**

**Check power mode**:
1. Open Windows Settings
2. System → Power & battery
3. Set to "Best performance"
4. For laptops: Plug in charger while testing

### F. **GPU Driver Issues**

**Update GPU drivers**:
- **NVIDIA**: GeForce Experience
- **AMD**: AMD Software
- **Intel**: Intel Driver & Support Assistant

---

## 🎯 Performance Checklist

Run through this checklist:

- [ ] FPS Monitor shows in top-right corner
- [ ] Browser hardware acceleration is ON
- [ ] Tested in production build (`npm run build && npm run preview`)
- [ ] No heavy browser extensions running
- [ ] Laptop is plugged in (if applicable)
- [ ] Windows power mode is "Best performance"
- [ ] GPU drivers are up to date
- [ ] Hero image is optimized (<500KB)

---

## 📊 Expected FPS Results

| Setup | Expected FPS | Notes |
|-------|--------------|-------|
| **Dev mode, 60Hz display** | 45-60 FPS | HMR overhead |
| **Production, 60Hz display** | 60 FPS (locked) | Should be smooth |
| **Dev mode, 144Hz display** | 80-120 FPS | Still usable |
| **Production, 144Hz display** | 120-144 FPS | Butter smooth |
| **Low-end laptop (integrated GPU)** | 30-50 FPS | Acceptable |

---

## 🔍 Advanced Debugging

### Chrome DevTools Method

1. **Open DevTools** (F12)
2. **Performance Tab**
3. **Click Record** ⏺️
4. **Scroll up and down** for 5 seconds
5. **Stop recording**
6. **Look for**:
   - Long tasks (>50ms) → Bad
   - Many "Recalculate Style" → Expensive CSS
   - "Composite Layers" taking >16ms → GPU bottleneck

### Check Composite Layers

In Chrome DevTools:
1. **More Tools** → **Rendering**
2. Enable **Layer borders**
3. Orange/cyan borders = GPU layers
4. Too many layers can hurt performance!

---

## 🛠️ Additional Optimizations (If Still Slow)

### 1. Optimize Hero Image

```bash
# Install sharp (if not already installed)
npm install sharp

# Create optimization script
```

Then compress your image:
- Target size: **300-500KB**
- Resolution: **1920x1080** max
- Format: **WebP** or **AVIF**

### 2. Lazy Load Non-Critical Images

For images below the fold:
```html
<Image loading="lazy" decoding="async" />
```

### 3. Reduce Animation Complexity

If you have heavy animations, simplify them:
- Use `transform` only (not `top`, `left`, `width`, `height`)
- Limit simultaneous animations
- Use `will-change` sparingly

### 4. Check for Unnecessary Re-renders

If using React/Vue components:
- Avoid inline function definitions
- Memoize expensive computations
- Use keys properly for lists

---

## 🎮 Browser-Specific Tips

### Chrome/Edge
- Enable **VSync** in `chrome://flags`
- Search: "smooth scrolling" → Enable

### Firefox
- Go to `about:config`
- Set `layers.acceleration.force-enabled` → `true`
- Set `gfx.webrender.all` → `true`
- Restart browser

### Safari (if testing)
- Preferences → Advanced
- Enable "Show Develop menu"
- Develop → Experimental Features → WebGPU Beta

---

## 📈 Monitoring FPS Over Time

The FPS counter will help you:

1. **Compare before/after** changes
2. **Identify performance regressions** when adding features
3. **Test on different devices/browsers**
4. **Validate optimizations work**

**Pro Tip**: Take screenshots of FPS values to track improvements!

---

## ❓ Still Having Issues?

If FPS is still low after all this:

### Quick Diagnostic:

1. **What's your current FPS?** (from the monitor)
2. **Are you in dev or production?** (`npm run dev` vs `npm run build`)
3. **What's your laptop specs?** (CPU, RAM, GPU)
4. **What browser are you using?** (Chrome, Firefox, Edge)
5. **Is hardware acceleration enabled?**

### Emergency Performance Mode

If you absolutely need better FPS right now, try this:

```css
/* Add to global.css temporarily */
* {
  animation: none !important;
  transition: none !important;
}
```

This disables ALL animations but gives maximum FPS.

---

## ✅ Success Criteria

You've successfully optimized when:

- ✅ FPS stays **above 50** during scrolling
- ✅ No visible stuttering or jank
- ✅ Smooth scrolling experience
- ✅ Responsive to user input
- ✅ No lag when hovering over buttons

---

**Last Updated**: 2025-12-13  
**Status**: Actively monitoring performance

Need help? Check the FPS Monitor first! 🎯
