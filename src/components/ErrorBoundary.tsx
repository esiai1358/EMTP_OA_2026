import React, { ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught app error captured by ErrorBoundary:", error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  private handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.reload();
  };

  private handleGoHome = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-right" dir="rtl">
          <div className="w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-xl p-8 overflow-hidden relative">
            {/* Aesthetic Top Indicator Bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-red-500" />

            <div className="flex flex-col items-center text-center mb-6">
              <div className="h-14 w-14 rounded-full bg-red-50 flex items-center justify-center border border-red-100 mb-4 animate-pulse">
                <AlertTriangle className="h-7 w-7 text-red-500" />
              </div>
              <h1 className="text-xl font-black text-slate-900 mb-2">بروز خطا در اجرای نرم‌افزار</h1>
              <p className="text-sm text-slate-500 leading-relaxed max-w-md">
                متأسفانه یک خطای پیش‌بینی نشده در بارگذاری یا پردازش اطلاعات رخ داده است. این خطا جهت بررسی بخش فنی در کنسول مرورگر ثبت شد.
              </p>
            </div>

            {/* Error Details Box */}
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 mb-6 font-mono text-[11px] text-slate-600 overflow-x-auto text-left" dir="ltr">
              <div className="font-bold text-red-600 mb-1">
                {this.state.error?.name || "Error"}: {this.state.error?.message || "Unknown error occurred"}
              </div>
              {this.state.errorInfo && (
                <pre className="whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto mt-2 text-slate-500">
                  {this.state.errorInfo.componentStack}
                </pre>
              )}
            </div>

            {/* Actions Block */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full sm:w-auto px-5 py-2.5 bg-brand-primary text-white hover:bg-brand-primary/90 font-black text-xs rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                style={{ backgroundColor: "#0284c7" }} // Fallback if brand color isn't loaded
              >
                <RefreshCw className="h-4 w-4 animate-spin-slow" />
                <span>بارگذاری مجدد سیستم</span>
              </button>
              
              <button
                type="button"
                onClick={this.handleGoHome}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 font-extrabold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Home className="h-4 w-4 text-slate-500" />
                <span>بازگشت به صفحه اصلی</span>
              </button>
            </div>

            {/* Footer Brand Info */}
            <div className="mt-8 pt-4 border-t border-slate-100 text-center text-[10px] text-slate-400 font-mono">
              عمران آذرستان © 2026 • Azarestan Engineering Group
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
