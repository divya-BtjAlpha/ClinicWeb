# 🔧 Chatbot Not Showing - Troubleshooting Guide

## ✅ Quick Fix Steps

### Step 1: Hard Refresh Browser
**Windows**: Press `Ctrl + Shift + R` or `Ctrl + F5`
**Mac**: Press `Cmd + Shift + R`

This clears browser cache and reloads fresh code.

---

### Step 2: Restart Dev Server
In terminal (stop with Ctrl+C, then):
```bash
npm run dev
```

---

### Step 3: Check Browser Console
1. Press `F12` in browser
2. Click "Console" tab
3. Look for RED errors
4. Share any errors you see

---

### Step 4: Verify Chatbot Button Location
The chatbot button should be:
- **Position**: Bottom-right corner
- **Size**: 64x64 pixels (round button)
- **Color**: Green gradient
- **Icon**: Robot icon with "AI" badge

If screen is small, button might be off-screen. Try:
- Zooming out: `Ctrl + -` (minus)
- Scrolling to bottom of page
- Checking on desktop (not mobile)

---

### Step 5: Check if Footer is Hiding It
The chatbot is BELOW the Footer component. Check:

1. **Open**: `src/App.jsx`
2. **Verify order**:
   ```jsx
   <Footer />
   <AIChatbot />  ← Should be AFTER Footer
   ```

3. If Footer is covering it, chatbot has `z-50` (high z-index) which should be on top.

---

### Step 6: Check Component Import
**File**: `src/App.jsx`

Should have:
```jsx
import AIChatbot from './components/AIChatbot';

// And in return statement:
<AIChatbot />
```

---

### Step 7: Verify No JavaScript Errors
Common issues:
- ❌ Missing package: Run `npm install`
- ❌ Import errors: Check all imports exist
- ❌ Syntax errors: Check console

---

### Step 8: Check if Hidden by CSS
Open browser DevTools (F12) and run in Console:
```javascript
// Check if element exists
document.querySelector('button[aria-label="Open AI Assistant"]')

// Should return: <button>...</button>
// If null, component not rendering
```

---

### Step 9: Mobile View Issue
If on mobile/small screen:
- Button might be outside viewport
- Try desktop view
- Check responsive design mode (F12 → Toggle device toolbar)

---

### Step 10: CSS Conflict Check
In browser DevTools:
1. Inspect page (right-click → Inspect)
2. Look for `<AIChatbot />` component in Elements
3. Check if `display: none` or `visibility: hidden` applied
4. Check if `position: fixed` is working

---

## 🧪 Quick Test

### Test 1: Check if Component Renders
Add console.log in AIChatbot.jsx:

```jsx
const AIChatbot = () => {
  console.log('🤖 Chatbot component loaded!'); // ADD THIS LINE
  const [isOpen, setIsOpen] = useState(false);
  ...
```

Refresh browser → Check console → Should see "🤖 Chatbot component loaded!"

---

### Test 2: Force Button to Always Show
Temporarily change in AIChatbot.jsx:

```jsx
// Change this:
const [isOpen, setIsOpen] = useState(false);

// To this:
const [isOpen, setIsOpen] = useState(true);
```

Save → Refresh → Chat window should be OPEN by default.

If it shows, then button logic works. Change back to `false`.

---

## 🚨 Common Issues & Solutions

### Issue 1: "Cannot find module AIChatbot"
**Solution**: Check file path
```bash
# Should exist:
src/components/AIChatbot.jsx
```

### Issue 2: White screen / blank page
**Solution**: JavaScript error. Check console (F12).

### Issue 3: Button shows but click doesn't work
**Solution**: Check `setIsOpen` state management.

### Issue 4: Animations not working
**Solution**: 
```bash
npm install framer-motion
```

### Issue 5: Icons not showing
**Solution**:
```bash
npm install react-icons
```

---

## 📍 Where Chatbot Should Appear

```
┌─────────────────────────────┐
│                             │
│         Your Page           │
│                             │
│                             │
│                        ┌───┐│
│                        │🤖 ││ ← HERE
│                        │AI ││   (bottom-right)
│                        └───┘│
└─────────────────────────────┘
```

**Exact Position**: 24px from bottom, 24px from right

---

## 💻 Quick Debug Commands

Run in browser console (F12):

```javascript
// 1. Check if component exists
console.log(document.querySelector('.fixed.bottom-6.right-6'));

// 2. Check z-index
const btn = document.querySelector('button[aria-label="Open AI Assistant"]');
console.log(window.getComputedStyle(btn).zIndex); // Should be 50

// 3. Check if hidden
console.log(window.getComputedStyle(btn).display); // Should be 'flex'
console.log(window.getComputedStyle(btn).visibility); // Should be 'visible'

// 4. Force click (if button exists but invisible)
document.querySelector('button[aria-label="Open AI Assistant"]')?.click();
```

---

## ✅ Success Checklist

Before asking for help, verify:

- [ ] Dev server is running (`npm run dev`)
- [ ] Browser refreshed with Ctrl+Shift+R
- [ ] No red errors in console (F12)
- [ ] AIChatbot imported in App.jsx
- [ ] `<AIChatbot />` rendered in App.jsx
- [ ] File exists: `src/components/AIChatbot.jsx`
- [ ] React Icons installed
- [ ] Framer Motion installed
- [ ] Viewing on desktop (not tiny mobile screen)
- [ ] Scrolled to bottom of page
- [ ] Checked right side of screen

---

## 🆘 Still Not Working?

### Share This Info:
1. **Browser console errors** (screenshot)
2. **npm run dev output** (any errors?)
3. **Browser type** (Chrome, Firefox, etc)
4. **Screen size** (desktop or mobile?)
5. **URL** (which page are you on?)

---

## 🎯 Expected Behavior

### When Working Correctly:
1. ✅ Green circular button appears bottom-right
2. ✅ Button has rotating gradient animation
3. ✅ Robot icon visible with "AI" badge
4. ✅ Star sparkle animation
5. ✅ Button scales on hover
6. ✅ Clicking opens chat window
7. ✅ Chat window overlays page content
8. ✅ Can close with X button

---

**Last Resort**: 
```bash
# Nuclear option - reinstall everything
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

**Made with ❤️ - AI Healthcare Platform Troubleshooting**
