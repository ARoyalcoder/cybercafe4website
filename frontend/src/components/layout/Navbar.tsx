import {
  useEffect,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import {
  ChevronDown,
  LinkIcon,
  Menu,
} from "lucide-react";
import { getProfile } from "../../api/authApi";

interface NavbarProps {
  onMenuClick: () => void;
  isSidebarOpen?: boolean;
}

export default function Navbar({ onMenuClick, isSidebarOpen }: NavbarProps) {
  const [user, setUser] =
    useState<any>(null);
  const [showProfile, setShowProfile] =
    useState(false);
  const location = useLocation();

  useEffect(() => {
    getProfile()
      .then((res) =>
        setUser(res.user)
      )
      .catch(console.error);
  }, []);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.startsWith("/folders/")) return "Folder Details";
    if (path === "/folders") return "Folders";
    if (path === "/dashboard") return "Dashboard";
    if (path === "/subscription") return "Subscription";
    if (path === "/payments") return "Payments";
    if (path === "/settings") return "Settings";
    if (path === "/qr") return "QR Share Node";
    if (path === "/merge-pdf") return "Merge PDF";
    return "Dashboard";
  };

  return (
    <header
      className="
      h-20
      px-4
      md:px-8
      flex
      items-center
      justify-between
      w-full
    "
    >
      {/* Left */}

      <div className="flex items-center gap-3">
        {/* Hamburger menu */}
        {!isSidebarOpen && (
          <button
            onClick={onMenuClick}
            className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-all"
          >
            <Menu size={24} />
          </button>
        )}

        <div>
          <h2 className="text-xl md:text-2xl font-bold text-neutral-900">
            {getPageTitle()}
          </h2>

          <p className="hidden sm:block text-xs md:text-sm text-neutral-500">
            Welcome back,{" "}
            {user?.name || "User"}
          </p>
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-4">
        {/* Profile */}

        <div
          className="relative"
          onMouseEnter={() =>
            setShowProfile(true)
          }
          onMouseLeave={() =>
            setShowProfile(false)
          }
        >
          <button
            className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-zinc-200
            bg-white
            px-3
            py-2
            shadow-sm
            cursor-pointer
          "
          >
            <div
              className="
              h-11
              w-11
              rounded-full
              bg-amber-700
              flex
              items-center
              justify-center
              text-white
              font-bold
            "
            >
              {user?.name
                ?.charAt(0)
                ?.toUpperCase()}
            </div>

            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-neutral-800">
                {user?.name}
              </p>

              <p className="text-xs text-neutral-500">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={16}
              className="text-neutral-400"
            />
          </button>

          {showProfile && (
            <div
              className="
              absolute
              right-0
              top-16
              w-72
              md:w-96
              max-w-[calc(100vw-32px)]
              overflow-hidden
              rounded-3xl
              border
              border-zinc-200
              bg-white
              shadow-xl
              z-50
            "
            >
              {/* Header */}

              <div
                className="
                bg-neutral-900
                p-6
                text-white
              "
              >
                <div className="flex items-center gap-4">
                  <div
                    className="
                    h-16
                    w-16
                    rounded-full
                    bg-white/10
                    flex
                    items-center
                    justify-center
                    text-2xl
                    font-bold
                    text-amber-500
                    border
                    border-neutral-800
                  "
                  >
                    {user?.name
                      ?.charAt(0)
                      ?.toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-lg truncate">
                      {user?.name}
                    </h3>

                    <p className="text-sm text-neutral-400 truncate">
                      {user?.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Body */}

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div
                    className="
                    rounded-2xl
                    border
                    border-zinc-100
                    bg-zinc-50
                    p-4
                  "
                  >
                    <p className="text-xs text-neutral-500">
                      Account
                    </p>

                    <p className="mt-1 font-semibold text-neutral-800">
                      Premium
                    </p>
                  </div>

                  <div
                    className="
                    rounded-2xl
                    border
                    border-zinc-100
                    bg-zinc-50
                    p-4
                  "
                  >
                    <p className="text-xs text-neutral-500">
                      Uploads
                    </p>

                    <p
                      className={`mt-1 font-semibold ${user?.uploadEnabled
                          ? "text-emerald-600"
                          : "text-red-600"
                        }`}
                    >
                      {user?.uploadEnabled
                        ? "Enabled"
                        : "Disabled"}
                    </p>
                  </div>
                </div>

                <div
                  className="
                  rounded-2xl
                  border
                  border-zinc-100
                  bg-zinc-50
                  p-4
                "
                >
                  <div className="flex items-center gap-2 mb-2 text-neutral-500">
                    <LinkIcon size={14} />
                    Public Upload Link
                  </div>

                  <p className="break-all text-xs text-neutral-700">
                    {user?.publicLink}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">
                      User ID
                    </span>

                    <span className="text-neutral-800">
                      {user?._id?.slice(-8)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">
                      Email
                    </span>

                    <span className="text-neutral-800 truncate max-w-[150px]" title={user?.email}>
                      {user?.email}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}