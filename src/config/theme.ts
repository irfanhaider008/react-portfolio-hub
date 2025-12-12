// Theme Configuration - Edit colors here to change the entire app theme
// All values are HSL format: "hue saturation% lightness%"

export const themeConfig = {
  light: {
    // Main backgrounds
    background: "220 20% 97%",
    foreground: "220 40% 10%",
    
    // Card colors
    card: "0 0% 100%",
    cardForeground: "220 40% 10%",
    
    // Primary brand color
    primary: "220 85% 50%",
    primaryForeground: "0 0% 100%",
    
    // Secondary colors
    secondary: "220 15% 92%",
    secondaryForeground: "220 40% 15%",
    
    // Muted/subtle colors
    muted: "220 12% 90%",
    mutedForeground: "220 25% 35%",
    
    // Accent color
    accent: "260 75% 55%",
    accentForeground: "0 0% 100%",
    
    // Headings - EDIT THESE FOR HEADING VISIBILITY
    heading: "220 50% 8%",
    headingSecondary: "220 35% 20%",
    
    // Borders and inputs
    border: "220 15% 88%",
    input: "220 15% 88%",
    ring: "220 85% 50%",
    
    // Glow effects
    glowPrimary: "220 85% 50%",
    
    // Sidebar colors
    sidebarBackground: "220 25% 95%",
    sidebarForeground: "220 40% 10%",
    sidebarBorder: "220 15% 85%",
  },
  dark: {
    // Main backgrounds
    background: "220 25% 6%",
    foreground: "220 15% 95%",
    
    // Card colors
    card: "220 25% 10%",
    cardForeground: "220 15% 95%",
    
    // Primary brand color
    primary: "195 100% 50%",
    primaryForeground: "220 25% 6%",
    
    // Secondary colors
    secondary: "220 20% 15%",
    secondaryForeground: "220 15% 90%",
    
    // Muted/subtle colors
    muted: "220 15% 18%",
    mutedForeground: "220 15% 70%",
    
    // Accent color
    accent: "280 85% 65%",
    accentForeground: "0 0% 100%",
    
    // Headings - EDIT THESE FOR HEADING VISIBILITY
    heading: "0 0% 100%",
    headingSecondary: "220 15% 85%",
    
    // Borders and inputs
    border: "220 15% 20%",
    input: "220 15% 20%",
    ring: "195 100% 50%",
    
    // Glow effects
    glowPrimary: "195 100% 50%",
    
    // Sidebar colors
    sidebarBackground: "220 25% 8%",
    sidebarForeground: "220 15% 95%",
    sidebarBorder: "220 15% 18%",
  },
};

// Export individual theme values for easy access
export const lightTheme = themeConfig.light;
export const darkTheme = themeConfig.dark;
