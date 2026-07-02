import {
    Routes,
    Route,
} from "react-router-dom";

import { lazy, Suspense } from "react";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Loader from "../components/Loader/Loader";

const Login = lazy(() => import("../pages/auth/Login"));
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));
const AuthSuccess = lazy(() => import("../pages/auth/AuthSuccess"));
const FolderList = lazy(() => import("../pages/folders/FolderList"));
const FolderDetails = lazy(() => import("../pages/folders/FolderDetail"));
const Subscription = lazy(() => import("../pages/subscription/Subscription"));
const PaymentHistory = lazy(() => import("../pages/payments/PaymentHistory"));
const Settings = lazy(() => import("../settings/Settings"));
const PaymentSuccess = lazy(() => import("../pages/payments/PaymentSuccess"));
const PaymentFailed = lazy(() => import("../pages/payments/PaymentFailed"));
const PublicUpload = lazy(() => import("../pages/public/PublicUpload"));
const QrPage = lazy(() => import("../pages/qr/QrPage"));
const LandingPage = lazy(() => import("../pages/landing/LandingPage"));
const MergePdfPage = lazy(() => import("../pages/pdf/MergePdfPage"));

export default function AppRoutes() {
    return (
        <Suspense fallback={
            <div className="min-h-screen w-full flex items-center justify-center bg-[#030712]">
                <Loader />
            </div>
        }>
            <Routes>
                <Route
                    path="/"
                    element={<LandingPage />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/auth/success"
                    element={<AuthSuccess />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/folders"
                    element={
                        <ProtectedRoute>
                            <FolderList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/folders/:id"
                    element={
                        <ProtectedRoute>
                            <FolderDetails />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/subscription"
                    element={
                        <ProtectedRoute>
                            <Subscription />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/payments"
                    element={
                        <ProtectedRoute>
                            <PaymentHistory />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/payment-success"
                    element={
                        <PaymentSuccess />
                    }
                />

                <Route
                    path="/payment-failed"
                    element={
                        <PaymentFailed />
                    }
                />

                <Route
                    path="/user/:slug"
                    element={<PublicUpload />}
                />
                <Route
                    path="/qr"
                    element={
                        <ProtectedRoute>
                            <QrPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/merge-pdf"
                    element={
                        <ProtectedRoute>
                            <MergePdfPage />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </Suspense>
    );
}