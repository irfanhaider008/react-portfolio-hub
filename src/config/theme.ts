// Theme Configuration - Edit colors here to change the entire app theme
// All values are HSL format: "hue saturation% lightness%"

export const themeConfig = {
  light: {
    // Main backgrounds
    background: "220 20% 97%",
    foreground: "220 45% 8%",
    
    // Card colors
    card: "0 0% 100%",
    cardForeground: "220 45% 8%",
    
    // Primary brand color
    primary: "220 85% 45%",
    primaryForeground: "0 0% 100%",
    
    // Secondary colors
    secondary: "220 15% 92%",
    secondaryForeground: "220 45% 12%",
    
    // Muted/subtle colors
    muted: "220 12% 90%",
    mutedForeground: "220 30% 28%",
    
    // Accent color
    accent: "260 75% 50%",
    accentForeground: "0 0% 100%",
    
    // Headings - EDIT THESE FOR HEADING VISIBILITY
    heading: "220 55% 5%",
    headingSecondary: "220 40% 15%",
    
    // Borders and inputs
    border: "220 15% 85%",
    input: "220 15% 85%",
    ring: "220 85% 45%",
    
    // Glow effects
    glowPrimary: "220 85% 45%",
    
    // Hover colors (light mode)
    hoverBackground: "220 20% 94%",
    hoverForeground: "220 85% 40%",
    
    // Sidebar colors
    sidebarBackground: "220 25% 95%",
    sidebarForeground: "220 45% 8%",
    sidebarBorder: "220 15% 85%",
  },
  dark: {
    // Main backgrounds
    background: "220 25% 6%",
    foreground: "220 10% 96%",
    
    // Card colors
    card: "220 25% 10%",
    cardForeground: "220 10% 96%",
    
    // Primary brand color
    primary: "195 100% 50%",
    primaryForeground: "220 25% 6%",
    
    // Secondary colors
    secondary: "220 20% 15%",
    secondaryForeground: "220 10% 92%",
    
    // Muted/subtle colors
    muted: "220 15% 18%",
    mutedForeground: "220 10% 75%",
    
    // Accent color
    accent: "280 85% 65%",
    accentForeground: "0 0% 100%",
    
    // Headings - EDIT THESE FOR HEADING VISIBILITY
    heading: "0 0% 100%",
    headingSecondary: "220 10% 88%",
    
    // Borders and inputs
    border: "220 15% 20%",
    input: "220 15% 20%",
    ring: "195 100% 50%",
    
    // Glow effects
    glowPrimary: "195 100% 50%",
    
    // Hover colors (dark mode)
    hoverBackground: "220 25% 12%",
    hoverForeground: "195 100% 55%",
    
    // Sidebar colors
    sidebarBackground: "220 25% 8%",
    sidebarForeground: "220 10% 96%",
    sidebarBorder: "220 15% 18%",
  },
};

// Export individual theme values for easy access
export const lightTheme = themeConfig.light;
export const darkTheme = themeConfig.dark;
