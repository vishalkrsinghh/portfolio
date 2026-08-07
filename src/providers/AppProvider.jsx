import { NavigationProvider } from "./NavigationContext";
// import { ThemeProvider } from "./ThemeProvider";

const AppProvider = ({ children }) => {
  return (
    // <ThemeProvider>
      <NavigationProvider>
        {children}
      </NavigationProvider>
    // </ThemeProvider>
  );
};

export default AppProvider;