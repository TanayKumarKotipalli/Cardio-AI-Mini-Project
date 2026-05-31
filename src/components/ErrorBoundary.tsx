import * as React from "react";

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message?: string }
> {
  state = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center p-6">
          <div className="max-w-lg rounded-lg border border-red-200 bg-red-50 p-6 text-red-900">
            <h1 className="mb-2 text-xl font-bold">Something went wrong</h1>
            <p>{this.state.message}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
