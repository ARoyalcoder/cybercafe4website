import { Link } from "react-router-dom";

import {
    FolderOpen,
    FileText,
    HardDrive,
    Crown,
    CreditCard,
    QrCode,
} from "lucide-react";

interface Props {
    stats: any;
}

export default function DashboardStats({
    stats,
}: Props) {
    const storageUsedMB =
        (
            (stats?.storageUsed || 0) /
            1024 /
            1024
        ).toFixed(2);

    return (
        <>
            {/* Stats */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Folder Card */}

                <div className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-zinc-300 transition duration-300 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-zinc-500 text-sm font-medium">
                                Total Folders
                            </p>

                            <h2 className="text-3xl font-extrabold mt-2 text-neutral-900">
                                {stats?.totalFolders ??
                                    0}
                            </h2>
                        </div>

                        <div className="p-3 bg-amber-50 rounded-2xl">
                            <FolderOpen
                                size={24}
                                className="text-amber-700"
                            />
                        </div>
                    </div>
                </div>

                {/* Files */}

                <div className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-zinc-300 transition duration-300 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-zinc-500 text-sm font-medium">
                                Total Files
                            </p>

                            <h2 className="text-3xl font-extrabold mt-2 text-neutral-900">
                                {stats?.totalFiles ??
                                    0}
                            </h2>
                        </div>

                        <div className="p-3 bg-neutral-100 rounded-2xl">
                            <FileText
                                size={24}
                                className="text-neutral-800"
                            />
                        </div>
                    </div>
                </div>

                {/* Storage */}

                <div className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-zinc-300 transition duration-300 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-zinc-500 text-sm font-medium">
                                Storage Used
                            </p>

                            <h2 className="text-3xl font-extrabold mt-2 text-neutral-900">
                                {storageUsedMB}
                                MB
                            </h2>
                        </div>

                        <div className="p-3 bg-amber-50 rounded-2xl">
                            <HardDrive
                                size={24}
                                className="text-amber-750"
                            />
                        </div>
                    </div>
                </div>

                {/* Plan */}

                <div className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-zinc-300 transition duration-300 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-zinc-500 text-sm font-medium">
                                Current Plan
                            </p>

                            <h2 className="text-3xl font-extrabold mt-2 capitalize text-neutral-900">
                                {stats?.plan ||
                                    "free"}
                            </h2>
                        </div>

                        <div className="p-3 bg-neutral-950 rounded-2xl">
                            <Crown
                                size={24}
                                className="text-amber-400"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}

            <div className="mt-8">
                <h2 className="text-xl font-bold mb-4 text-neutral-900">
                    Quick Actions
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link
                        to="/payments"
                        className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-amber-700/20 hover:-translate-y-0.5 transition duration-300 shadow-sm group"
                    >
                        <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-amber-50 transition">
                            <CreditCard
                                size={22}
                                className="text-neutral-800 group-hover:text-amber-700 transition"
                            />
                        </div>

                        <h3 className="font-semibold text-lg text-neutral-900">
                            Payment History
                        </h3>

                        <p className="text-zinc-500 text-sm mt-1">
                            View all payment
                            transactions.
                        </p>
                    </Link>

                    <Link
                        to="/qr"
                        className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-amber-700/20 hover:-translate-y-0.5 transition duration-300 shadow-sm group"
                    >
                        <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-amber-50 transition">
                            <QrCode
                                size={22}
                                className="text-neutral-800 group-hover:text-amber-700 transition"
                            />
                        </div>

                        <h3 className="font-semibold text-lg text-neutral-900">
                            QR Upload
                        </h3>

                        <p className="text-zinc-500 text-sm mt-1">
                            Share upload QR and
                            link.
                        </p>
                    </Link>

                    <Link
                        to="/folders"
                        className="bg-white border border-zinc-200 rounded-3xl p-6 hover:shadow-md hover:border-amber-700/20 hover:-translate-y-0.5 transition duration-300 shadow-sm group"
                    >
                        <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-amber-50 transition">
                            <FolderOpen
                                size={22}
                                className="text-neutral-800 group-hover:text-amber-700 transition"
                            />
                        </div>

                        <h3 className="font-semibold text-lg text-neutral-900">
                            Manage Folders
                        </h3>

                        <p className="text-zinc-500 text-sm mt-1">
                            View uploaded
                            documents.
                        </p>
                    </Link>
                </div>
            </div>
        </>
    );
}