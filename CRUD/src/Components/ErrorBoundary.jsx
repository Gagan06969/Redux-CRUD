import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // You can also log the error to an error reporting service
    console.log(error, info);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="d-flex justify-content-center align-items-center vh-100">
           <div className="text-center">
             <h1>Something went wrong.</h1>
             <p>Please try refreshing the page.</p>
           </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
