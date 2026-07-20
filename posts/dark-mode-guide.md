---
title: "Dark Mode Guide"
slug: "dark-mode-guide"
date: "2024-01-05"
author: "You"
category: "Design"
tags: ["dark-mode", "ui", "design", "tailwind"]
excerpt: "A comprehensive guide to implementing dark mode in your web applications using Tailwind CSS."
---

# Dark Mode Guide

Dark mode is becoming increasingly popular. Let's explore how to implement it effectively in your web applications.

## Why Dark Mode?

Dark mode provides:
- 🌙 Reduced eye strain
- 🔋 Better battery life on OLED screens
- ✨ Modern, sleek appearance
- ♿ Better accessibility options

## Implementation with Tailwind CSS

### 1. Enable Dark Mode

Add to `next.config.ts`:
```javascript
{
  darkMode: 'class',
}
```

### 2. Use Dark Mode Classes

```html
<div class="bg-white dark:bg-gray-900">
  <p class="text-gray-900 dark:text-white">Content</p>
</div>
```

### 3. Toggle Dark Mode

```javascript
export function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false)
  
  return (
    <button
      onClick={() => {
        setIsDark(!isDark)
        document.documentElement.classList.toggle('dark')
      }}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}
```

## Best Practices

1. **Use system preferences** as default
2. **Remember user preference** in localStorage
3. **Smooth transitions** between modes
4. **Test accessibility** in both modes
5. **Use consistent color palettes**

---

**Make your app beautiful in all lighting conditions!**
