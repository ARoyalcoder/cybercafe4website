import { Link } from "react-router-dom";

import {
  FolderOpen,
  ChevronRight,
  Clock3,
} from "lucide-react";

interface Props {
  recentFolders: any[];
}

export default function RecentUploads({
  recentFolders,
}: Props) {
  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900">
            Recent Uploads
          </h2>

          <p className="text-sm text-zinc-500 mt-1">
            Latest customer uploads
          </p>
        </div>

        <Link
          to="/folders"
          className="
            text-amber-700
            font-semibold
            hover:text-amber-800
            transition
          "
        >
          View All
        </Link>
      </div>

      {recentFolders.length === 0 ? (
        <div
          className="
            rounded-3xl
            border
            border-zinc-200
            bg-white
            p-12
            text-center
            shadow-sm
          "
        >
          <FolderOpen
            size={50}
            className="mx-auto text-zinc-300"
          />

          <h3 className="mt-4 text-lg font-semibold text-neutral-850">
            No Uploads Yet
          </h3>

          <p className="text-zinc-500 mt-2">
            Recent uploads will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
          {recentFolders
            .slice(0, 5)
            .map((folder: any) => (
              <Link
                key={folder._id}
                to={`/folders/${folder._id}`}
                className="
                  group
                  rounded-3xl
                  border
                  border-zinc-200
                  bg-white
                  p-5
                  hover:border-amber-700/20
                  hover:-translate-y-1
                  hover:shadow-md
                  transition-all
                  duration-300
                "
              >
                {/* Top */}

                <div className="flex items-center justify-between">
                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-amber-50
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FolderOpen
                      size={28}
                      className="text-amber-700"
                    />
                  </div>

                  <ChevronRight
                    size={18}
                    className="
                      text-zinc-400
                      group-hover:text-amber-700
                      group-hover:translate-x-1
                      transition-all
                    "
                  />
                </div>

                {/* Content */}

                <div className="mt-5">
                  <h3 className="font-semibold text-neutral-850 truncate">
                    {folder.customerName}
                  </h3>

                  <p className="text-sm text-zinc-500 truncate mt-1">
                    {folder.folderName}
                  </p>
                </div>

                {/* Files */}

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-400">
                      Files
                    </p>

                    <p className="font-bold text-lg text-neutral-800">
                      {folder.totalFiles}
                    </p>
                  </div>

                  <span
                    className="
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      font-medium
                      bg-emerald-50
                      text-emerald-700
                      border
                      border-emerald-100
                    "
                  >
                    Active
                  </span>
                </div>

                {/* Date */}

                <div
                  className="
                    mt-4
                    pt-4
                    border-t
                    border-zinc-150
                    flex
                    items-center
                    gap-2
                    text-xs
                    text-zinc-400
                  "
                >
                  <Clock3 size={13} />

                  {new Date(
                    folder.createdAt
                  ).toLocaleDateString()}
                </div>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}