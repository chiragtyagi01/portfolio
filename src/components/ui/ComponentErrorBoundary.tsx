"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";

interface Props {
  children: React.ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
}

export class ComponentErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-6 text-center text-sm text-slate-600 dark:text-slate-300"
        >
          <AlertTriangle className="w-5 h-5 mx-auto mb-2 text-rose-500" aria-hidden="true" />
          <p className="font-medium">
            {this.props.fallbackTitle || "This widget could not be loaded."}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
