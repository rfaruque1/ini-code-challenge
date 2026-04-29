import { useRef, useState, type ChangeEvent } from "react";
import { Button } from "../Button/Button";
import { X } from "lucide-react";

interface FileUploadProps {
  onSelectedFile: (file: File) => void;
  onUpload: () => void;
}

export const FileUpload = ({ onSelectedFile, onUpload }: FileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | undefined>(undefined);

  const handleOnClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const handleOnChange = (input: ChangeEvent<HTMLInputElement>) => {
    setFile(input.target.files[0]);
    onSelectedFile(input.target.files[0]);
  };

  return (
    <>
      <input
        className="hidden"
        ref={fileInputRef}
        type="file"
        onChange={handleOnChange}
      />
      {file && (
        <div className="flex items-center text-sm p-6 bg-green-300 rounded-2xl">
          <span className="font-bold mr-3">File selected: {file.name}</span>
          <X
            className="bg-red-100 rounded-xl cursor-pointer hover:opacity-90"
            onClick={() => setFile(undefined)}
          />
        </div>
      )}

      <div className="flex gap-2">
        <Button label="Select file" onClick={handleOnClick} disabled={!!file} />
        <Button label="Upload" onClick={onUpload} disabled={!file} />
      </div>
    </>
  );
};
