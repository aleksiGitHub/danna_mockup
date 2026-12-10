import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { Camera, ImagePlus, RefreshCw, Trash2, UploadCloud } from 'lucide-react';
import { MAX_RECEIPT_FILE_SIZE_BYTES } from '../constants/surveyConfig';

interface ReceiptUploadProps {
  selectedFile: File | null;
  errorMessage?: string;
  onFileChange: (file: File | null) => void;
  onValidationError: (message: string) => void;
}

// Formatea el tamaño del archivo para mostrarlo al usuario de manera legible
function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Selector de foto de boleta adaptado a móvil (cámara/galería) y escritorio (clic/arrastrar)
export function ReceiptUpload({
  selectedFile,
  errorMessage,
  onFileChange,
  onValidationError,
}: ReceiptUploadProps) {
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Genera y limpia la URL temporal de vista previa cuando cambia el archivo seleccionado
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  // Valida que el archivo recibido sea una imagen dentro del límite permitido
  const validateAndSelectFile = (file: File | null) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onFileChange(null);
      onValidationError('Solo se permiten archivos de imagen (JPG, PNG, WEBP, etc.).');
      return;
    }

    if (file.size > MAX_RECEIPT_FILE_SIZE_BYTES) {
      onFileChange(null);
      onValidationError('La imagen supera el tamaño máximo permitido de 10 MB.');
      return;
    }

    onFileChange(file);
  };

  // Maneja la selección desde cualquiera de los dos inputs ocultos
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    validateAndSelectFile(file);
    // Limpia el valor del input para permitir volver a elegir el mismo archivo si se reemplaza
    event.target.value = '';
  };

  // Maneja el arrastre de archivos en escritorio
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0] ?? null;
    validateAndSelectFile(droppedFile);
  };

  const handleClearFile = () => {
    onFileChange(null);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-[#374151]">
        Sube tu boleta <span className="text-brand-red">*</span>
      </label>

      {/* Input oculto dedicado a cámara trasera en dispositivos móviles */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleInputChange}
        className="hidden"
        aria-label="Tomar foto de la boleta con la cámara"
      />

      {/* Input oculto dedicado a galería en móvil y selector de archivos en escritorio */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
        aria-label="Seleccionar foto de la boleta desde galería o archivos"
      />

      {/* Vista previa cuando ya se cargó una foto válida */}
      {selectedFile && previewUrl ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src={previewUrl}
              alt="Vista previa de la boleta cargada"
              className="h-44 w-full rounded-lg border border-gray-200 bg-white object-contain sm:h-28 sm:w-28 sm:shrink-0 sm:object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#111827]">{selectedFile.name}</p>
              <p className="mt-0.5 text-xs text-[#6B7280]">{formatFileSize(selectedFile.size)}</p>

              {/* Acciones para reemplazar o quitar la foto */}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-[#374151] transition hover:bg-gray-100 md:hidden"
                >
                  <Camera className="h-3.5 w-3.5 text-brand-red" />
                  Tomar otra
                </button>
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-[#374151] transition hover:bg-gray-100"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-brand-red" />
                  Cambiar foto
                </button>
                <button
                  type="button"
                  onClick={handleClearFile}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-brand-red transition hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Quitar
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Controles explícitos para móvil: cámara o galería */}
          <div
            className={`rounded-xl border-2 border-dashed p-4 md:hidden ${
              errorMessage ? 'border-brand-red bg-red-50/40' : 'border-gray-300 bg-gray-50'
            }`}
          >
            <p className="mb-3 text-center text-xs text-[#6B7280]">
              Elige cómo quieres subir la foto de tu boleta
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-red-hover active:scale-[0.99]"
              >
                <Camera className="h-4 w-4" />
                Tomar foto
              </button>
              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-[#374151] shadow-xs transition hover:bg-gray-100 active:scale-[0.99]"
              >
                <ImagePlus className="h-4 w-4 text-brand-red" />
                Seleccionar de galería
              </button>
            </div>
          </div>

          {/* Zona interactiva de clic o arrastrar y soltar en escritorio */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => galleryInputRef.current?.click()}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                galleryInputRef.current?.click();
              }
            }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`hidden cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition md:flex ${
              isDragging
                ? 'border-brand-red bg-brand-red/5'
                : errorMessage
                  ? 'border-brand-red bg-red-50/40'
                  : 'border-gray-300 bg-gray-50 hover:border-brand-red/60 hover:bg-gray-100/70'
            }`}
          >
            <UploadCloud className="h-9 w-9 text-brand-red" />
            <p className="mt-2.5 text-sm font-semibold text-[#111827]">
              Haz clic para seleccionar la foto de tu boleta o arrástrala aquí
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">Formatos de imagen (JPG, PNG, WEBP) · Máx. 10 MB</p>
          </div>
        </>
      )}

      {errorMessage && (
        <p role="alert" className="text-xs font-medium text-brand-red">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
