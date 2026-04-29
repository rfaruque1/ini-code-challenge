import { UploadIcon } from "lucide-react";
import { FileUpload } from "../UI/FileUpload/FileUpload";

interface UploadProps {
  onFileSelect: (selectedFile: File | undefined) => void;
  onUpload: () => void;
}

export const Upload = ({ onFileSelect, onUpload }: UploadProps) => {
  return (
    <div className="flex flex-col gap-2 border border-dashed justify-center items-center bg-gray-50 rounded-2xl p-4 w-[42rem] h-[33rem]">
      <span>
        <UploadIcon size={48} />
      </span>
      <h2 className="font-bold">Upload your recipe</h2>
      <h3>
        Load your recipe and we'll automatically extract the ingreidients needed
        and cooking instructions.
      </h3>

      <FileUpload
        onSelectedFile={(file) => onFileSelect(file)}
        onUpload={onUpload}
      />
    </div>
  );
};
