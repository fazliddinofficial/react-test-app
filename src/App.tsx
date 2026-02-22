import React from "react";

// Define a Higher-Order Component
function withExtraProp<T>(
  Component: React.ComponentType<T & { extraProp: string }>,
) {
  return function ExtraPropComponent(props: T) {
    return <Component {...props} extraProp="I'm an extra prop!" />;
  };
}

function SimpleComponent<T extends { extraProp: string }>({ extraProp }: T) {
  return <div>{extraProp}</div>;
}

// Create a new component using the HOC
const EnhancedComponent = withExtraProp(SimpleComponent);

function App() {
  return <EnhancedComponent />;
}

export default App;
