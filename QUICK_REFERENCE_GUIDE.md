# 🎨 Quick Reference Guide - Temple Management UI/UX

## 🎯 Common Class Combinations

### **Hero Sections**
```html
<div className="devotional-card animate-blessed-entrance">
  <h1 className="gradient-text-divine">Title</h1>
  <p className="text-secondary">Description</p>
</div>
```

### **Feature Cards**
```html
<div className="temple-card hover-lift">
  <span className="text-4xl animate-sacred-glow">🕉️</span>
  <h3 className="gradient-text-royal">Feature Name</h3>
  <p className="text-secondary">Feature description</p>
  <button className="btn-sacred">Learn More</button>
</div>
```

### **Stats/Metrics**
```html
<div className="card-sacred hover-scale">
  <div className="badge-gold">LIVE</div>
  <h2 className="text-white text-4xl">2,847</h2>
  <p className="text-white opacity-90">Active Users</p>
</div>
```

### **Important Announcements**
```html
<div className="attention-card animate-scale-in">
  <h2 className="gradient-text-sunrise">Important Notice</h2>
  <p className="text-primary">Your message here</p>
</div>
```

### **Glass Panels**
```html
<div className="glass-panel">
  <h3 className="gradient-text-divine">Panel Title</h3>
  <p className="text-secondary">Content goes here</p>
</div>
```

---

## 🎨 Color Usage Guide

| Purpose | Color Variable | Class Name |
|---------|---------------|------------|
| Primary Actions | `--sacred-gold` | `.text-gold` |
| Important Info | `--saffron-primary` | `.text-saffron` |
| Warnings/Alerts | `--maroon-deep` | `.text-maroon` |
| Body Text | `--text-secondary` | `.text-secondary` |
| Headings | `--text-primary` | `.text-primary` |
| Backgrounds | `--bg-card` | - |

---

## 🔘 Button Selection Guide

| Use Case | Button Class | When to Use |
|----------|--------------|-------------|
| Primary CTA | `.btn-sacred` | Main actions, submissions |
| Secondary Action | `.btn-divine` | Alternative actions |
| Urgent/Important | `.btn-maroon` | Critical actions, warnings |
| Subtle Actions | `.btn-glass` | Cancel, dismiss, secondary |

---

## 🎴 Card Selection Guide

| Card Type | Best For | Key Feature |
|-----------|----------|-------------|
| `.card-modern` | General content | Clean, versatile |
| `.card-sacred` | Featured items | Bold gradients |
| `.devotional-card` | Important sections | Golden borders |
| `.temple-card` | Feature showcases | Rotating gradient |
| `.attention-card` | Announcements | Pulsing effect |
| `.glass-panel` | Overlays | Translucent blur |

---

## 📐 Spacing System

```css
--spacing-xs: 0.25rem   /* 4px */
--spacing-sm: 0.5rem    /* 8px */
--spacing-md: 1rem      /* 16px */
--spacing-lg: 1.5rem    /* 24px */
--spacing-xl: 2rem      /* 32px */
--spacing-2xl: 3rem     /* 48px */
--spacing-3xl: 4rem     /* 64px */
```

---

## 🎬 Animation Quick Reference

| Animation | Effect | Duration | Use Case |
|-----------|--------|----------|----------|
| `animate-divine-pulse` | Pulsing glow | 3s | Icons, badges |
| `animate-sacred-glow` | Breathing glow | 2.5s | Featured elements |
| `animate-ethereal-float` | Floating | 6s | Decorative icons |
| `animate-blessed-entrance` | Entry fade+scale | 0.8s | Page elements |
| `animate-fade-in` | Simple fade | 0.6s | Content reveal |
| `animate-slide-in-up` | Slide from bottom | 0.7s | Cards, panels |
| `animate-scale-in` | Scale from center | 0.5s | Popups, modals |

---

## 🎨 Gradient Text Examples

```html
<h1 className="gradient-text-divine">Golden Divine</h1>
<h2 className="gradient-text-sacred">Saffron Sacred</h2>
<h3 className="gradient-text-royal">Royal Gold</h3>
<h4 className="gradient-text-maroon">Deep Maroon</h4>
<h5 className="gradient-text-sunrise">Warm Sunrise</h5>
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile: < 768px */
/* Tablet: 768px - 1023px */
/* Desktop: 1024px+ */
```

### Responsive Classes
- `.hidden-mobile` - Hide on mobile
- `.visible-mobile` - Show only on mobile

---

## 🎯 Layout Containers

```html
<!-- Standard Container -->
<div className="container section">
  <!-- Content -->
</div>

<!-- Narrow Container -->
<div className="container container-narrow section-sm">
  <!-- Content -->
</div>

<!-- Wide Container -->
<div className="container container-wide section-lg">
  <!-- Content -->
</div>
```

---

## 🏷️ Badge Usage

```html
<span className="badge badge-gold">Premium</span>
<span className="badge badge-saffron">Live</span>
<span className="badge badge-maroon">Urgent</span>
<span className="badge badge-glass">Info</span>
```

---

## 📊 Progress Bars

```html
<!-- Default Gold -->
<div className="progress-bar">
  <div className="progress-bar-fill" style={{width: '75%'}}></div>
</div>

<!-- Saffron Variant -->
<div className="progress-bar progress-bar-saffron">
  <div className="progress-bar-fill" style={{width: '60%'}}></div>
</div>

<!-- Maroon Variant -->
<div className="progress-bar progress-bar-maroon">
  <div className="progress-bar-fill" style={{width: '90%'}}></div>
</div>
```

---

## 🔄 Switch Buttons

```html
<div className="switch-button">
  <div className="switch-option active">Option 1</div>
  <div className="switch-option">Option 2</div>
</div>
```

---

## ✨ Hover Effects

```html
<div className="card-modern hover-lift">Lifts on hover</div>
<div className="temple-card hover-scale">Scales on hover</div>
<button className="btn-sacred hover-glow">Glows on hover</button>
<img className="hover-brightness" />
```

---

## 🎨 Background Gradients

```html
<div className="bg-gradient-divine">Divine Gold</div>
<div className="bg-gradient-sacred">Sacred Saffron</div>
<div className="bg-gradient-royal">Royal Gold</div>
<div className="bg-gradient-maroon">Deep Maroon</div>
<div className="bg-gradient-sunrise">Warm Sunrise</div>
<div className="bg-gradient-sunset">Evening Sunset</div>
```

---

## 🌟 Special Effects

```html
<!-- Glass Morphism -->
<div className="bg-glass-white">Content</div>
<div className="bg-glass-gold">Content</div>

<!-- Shadows -->
<div className="shadow-divine">Divine shadow</div>
<div className="shadow-sacred">Sacred shadow</div>

<!-- Glows -->
<div className="glow-gold">Golden glow</div>
<div className="glow-divine">Divine glow</div>
```

---

## 📏 Dividers

```html
<!-- Horizontal Divider -->
<hr className="divider" />

<!-- Vertical Divider -->
<div className="divider-vertical"></div>
```

---

## 🎯 Grid Layouts

```html
<!-- Responsive Grid -->
<div className="grid-responsive">
  <div className="card-modern">Card 1</div>
  <div className="card-modern">Card 2</div>
  <div className="card-modern">Card 3</div>
</div>

<!-- Card Grid -->
<div className="grid-cards">
  <div className="temple-card">Card 1</div>
  <div className="temple-card">Card 2</div>
</div>
```

---

## 💡 Pro Tips

1. **Combine animations**: Use multiple animations for rich effects
   ```html
   <div className="animate-blessed-entrance animate-divine-pulse">
   ```

2. **Layer shadows**: Combine shadows for depth
   ```html
   <div className="shadow-divine glow-gold">
   ```

3. **Gradient text + animation**: Eye-catching headers
   ```html
   <h1 className="gradient-text-divine animate-ethereal-float">
   ```

4. **Responsive spacing**: Use `section` classes for consistent spacing
   ```html
   <div className="section">
   ```

5. **Accessibility first**: Always include proper focus states and ARIA labels

---

## 🚀 Performance Best Practices

- Use `animate-*` classes sparingly for critical elements
- Prefer `transform` and `opacity` for animations
- Use `will-change` for frequently animated elements
- Lazy load images and heavy content
- Optimize font loading with `font-display: swap`

---

## 🎨 Color Palette Reference

### Gold Family
```
Sacred Gold:    #D4AF37
Temple Gold:    #FFB300
Divine Gold:    #FFC107
Royal Gold:     #B8860B
Brilliant Gold: #FFD54F
Warm Gold:      #FFAB00
```

### Saffron Family
```
Primary:   #FF6D00
Deep:      #E65100
Bright:    #FF9100
Light:     #FFB74D
Vibrant:   #FF8F00
```

### Maroon/Red Family
```
Deep Maroon:  #800020
Rich Maroon:  #A52A2A
Vermillion:   #E34234
Sacred Red:   #C62828
Ruby Red:     #D32F2F
```

---

**Quick Start**: Copy-paste these combinations and customize as needed!

🕉️ Happy Coding! 🪷
