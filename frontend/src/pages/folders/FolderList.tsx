import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { toast } from "sonner";
import DashboardLayout from "../../layouts/DashboardLayout";

import SearchBar from "../../components/folders/SearchBar";
import FolderCard from "../../components/folders/FolderCard";
import DeleteFoldersModal from "../../components/folders/DeleteFoldersModal";

import FolderHeader from "./FolderHeader";

import {
  getFolders,
  bulkDeleteFolders,
} from "../../api/folderApi";

export default function FolderList() {
  const [folders, setFolders] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [
    selectedFolders,
    setSelectedFolders,
  ] = useState<string[]>([]);

  const [isBulkMode, setIsBulkMode] = useState(false);

  const [isDeleting, setIsDeleting] =
    useState(false);

  const [
    showDeleteModal,
    setShowDeleteModal,
  ] = useState(false);

  useEffect(() => {
    getFolders()
      .then((res) =>
        setFolders(res.folders)
      )
      .catch(() =>
        toast.error(
          "Failed to load folders"
        )
      );
  }, []);

  const filteredFolders =
    useMemo(
      () =>
        folders.filter(
          (folder) =>
            folder.folderName
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )
        ),
      [folders, search]
    );

  const handleSelectFolder = (
    id: string
  ) => {
    setSelectedFolders((prev) =>
      prev.includes(id)
        ? prev.filter(
          (folderId) =>
            folderId !== id
        )
        : [...prev, id]
    );
  };

  const allSelected =
    filteredFolders.length > 0 &&
    filteredFolders.every(
      (folder) =>
        selectedFolders.includes(
          folder._id
        )
    );

  const handleStartBulkMode = () => {
    setIsBulkMode(true);
    setSelectedFolders([]);
  };

  const toggleSelectAll = () => {
    setSelectedFolders(
      allSelected
        ? []
        : filteredFolders.map((folder) => folder._id)
    );
  };

  const handleCancelBulkMode = () => {
    setIsBulkMode(false);
    setSelectedFolders([]);
  };

  const handleBulkDelete =
    async () => {
      if (
        !selectedFolders.length
      )
        return;

      const backup =
        folders;

      setIsDeleting(true);

      setFolders((prev) =>
        prev.filter(
          (folder) =>
            !selectedFolders.includes(
              folder._id
            )
        )
      );

      try {
        await bulkDeleteFolders(
          selectedFolders
        );

        toast.success(
          "Folders deleted successfully"
        );

        handleCancelBulkMode();

        setShowDeleteModal(
          false
        );
      } catch {
        setFolders(
          backup
        );

        toast.error(
          "Delete failed"
        );
      } finally {
        setIsDeleting(
          false
        );
      }
    };


  return (<DashboardLayout> <div className="max-w-7xl mx-auto">
    <FolderHeader
      allSelected={allSelected}
      hasFolders={filteredFolders.length > 0}
      onToggleSelectAll={toggleSelectAll}
      isBulkMode={isBulkMode}
      onCancelBulkMode={handleCancelBulkMode}
      selectedCount={selectedFolders.length}
      onDeleteClick={() => setShowDeleteModal(true)}
      onStartBulkMode={handleStartBulkMode}
    />

    <SearchBar
      value={search}
      onChange={setSearch}
    />

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-8">
      {filteredFolders.length >
        0 ? (
        filteredFolders.map(
          (folder) => (
            <FolderCard
              key={
                folder._id
              }
              folder={
                folder
              }
              selected={selectedFolders.includes(
                folder._id
              )}
              onSelect={
                handleSelectFolder
              }
              isBulkMode={isBulkMode}
            />
          )
        )
      ) : (
        <div className="col-span-full">
          No folders found
        </div>
      )}
    </div>

    <DeleteFoldersModal
      open={
        showDeleteModal
      }
      count={
        selectedFolders.length
      }
      loading={
        isDeleting
      }
      onClose={() =>
        setShowDeleteModal(
          false
        )
      }
      onConfirm={
        handleBulkDelete
      }
    />
  </div>
  </DashboardLayout>


  );
}
