import api from "./axios";

export const getUserPdfs = async () => {
  const response = await api.get("/files/pdfs");
  return response.data;
};

export const saveMergedPdf = async (formData: FormData) => {
  const response = await api.post("/files/save-merged", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
