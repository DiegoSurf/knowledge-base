"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Upload, FileText, Video, ImageIcon, X, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface FileUploadProps {
  onFileSelect: (file: File, preview: string | null) => void
  acceptedTypes: string[]
  maxSize: number // in MB
  currentFile?: File | null
}

interface UploadedFile {
  file: File
  preview: string | null
  progress: number
  status: "uploading" | "success" | "error"
  error?: string
}

const ACCEPTED_TYPES = {
  "application/pdf": { icon: FileText, label: "PDF", color: "text-red-600" },
  "video/mp4": { icon: Video, label: "Video MP4", color: "text-blue-600" },
  "video/avi": { icon: Video, label: "Video AVI", color: "text-blue-600" },
  "video/mov": { icon: Video, label: "Video MOV", color: "text-blue-600" },
  "image/jpeg": { icon: ImageIcon, label: "Imagen JPEG", color: "text-green-600" },
  "image/jpg": { icon: ImageIcon, label: "Imagen JPG", color: "text-green-600" },
  "image/png": { icon: ImageIcon, label: "Imagen PNG", color: "text-green-600" },
  "image/gif": { icon: ImageIcon, label: "Imagen GIF", color: "text-green-600" },
}

export default function FileUpload({ onFileSelect, acceptedTypes, maxSize, currentFile }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [error, setError] = useState<string | null>(null)

  const validateFile = (file: File): string | null => {
    if (!acceptedTypes.includes(file.type)) {
      return `Tipo de archivo no permitido. Tipos aceptados: ${acceptedTypes.map((type) => ACCEPTED_TYPES[type as keyof typeof ACCEPTED_TYPES]?.label).join(", ")}`
    }

    if (file.size > maxSize * 1024 * 1024) {
      return `El archivo es demasiado grande. Tamaño máximo: ${maxSize}MB`
    }

    return null
  }

  const generatePreview = async (file: File): Promise<string | null> => {
    if (file.type.startsWith("image/")) {
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = (e) => resolve(e.target?.result as string)
        reader.readAsDataURL(file)
      })
    }
    return null
  }

  const simulateUpload = (file: File, preview: string | null) => {
    const uploadFile: UploadedFile = {
      file,
      preview,
      progress: 0,
      status: "uploading",
    }

    setUploadedFile(uploadFile)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadedFile((prev) => {
        if (!prev) return null

        const newProgress = prev.progress + Math.random() * 30

        if (newProgress >= 100) {
          clearInterval(interval)
          const completedFile = { ...prev, progress: 100, status: "success" as const }
          onFileSelect(file, preview)
          return completedFile
        }

        return { ...prev, progress: newProgress }
      })
    }, 200)
  }

  const handleFiles = async (files: FileList) => {
    const file = files[0]
    if (!file) return

    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      return
    }

    setError(null)
    const preview = await generatePreview(file)
    simulateUpload(file, preview)
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files)
    }
  }

  const removeFile = () => {
    setUploadedFile(null)
    setError(null)
  }

  const getFileIcon = (fileType: string) => {
    const typeInfo = ACCEPTED_TYPES[fileType as keyof typeof ACCEPTED_TYPES]
    if (!typeInfo) return FileText
    return typeInfo.icon
  }

  const getFileColor = (fileType: string) => {
    const typeInfo = ACCEPTED_TYPES[fileType as keyof typeof ACCEPTED_TYPES]
    return typeInfo?.color || "text-gray-600"
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!uploadedFile && (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-muted-foreground/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept={acceptedTypes.join(",")}
            onChange={handleChange}
          />

          <Upload className={`h-8 w-8 mx-auto mb-2 ${dragActive ? "text-primary" : "text-muted-foreground"}`} />

          <p className="text-sm text-muted-foreground mb-2">
            Arrastra y suelta tu archivo aquí, o haz clic para seleccionar
          </p>

          <Button variant="outline" size="sm" asChild>
            <label htmlFor="file-upload" className="cursor-pointer">
              Seleccionar archivo
            </label>
          </Button>

          <div className="mt-4 text-xs text-muted-foreground">
            <p>
              Tipos permitidos:{" "}
              {acceptedTypes.map((type) => ACCEPTED_TYPES[type as keyof typeof ACCEPTED_TYPES]?.label).join(", ")}
            </p>
            <p>Tamaño máximo: {maxSize}MB</p>
          </div>
        </div>
      )}

      {uploadedFile && (
        <div className="border rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className={`flex-shrink-0 ${getFileColor(uploadedFile.file.type)}`}>
              {React.createElement(getFileIcon(uploadedFile.file.type), { className: "h-8 w-8" })}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium truncate">{uploadedFile.file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(uploadedFile.file.size)} •{" "}
                    {ACCEPTED_TYPES[uploadedFile.file.type as keyof typeof ACCEPTED_TYPES]?.label}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {uploadedFile.status === "success" && <Check className="h-5 w-5 text-green-600" />}
                  {uploadedFile.status === "error" && <AlertCircle className="h-5 w-5 text-red-600" />}
                  <Button variant="ghost" size="sm" onClick={removeFile} className="h-8 w-8 p-0">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {uploadedFile.status === "uploading" && (
                <div className="space-y-2">
                  <Progress value={uploadedFile.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">Subiendo... {Math.round(uploadedFile.progress)}%</p>
                </div>
              )}

              {uploadedFile.status === "success" && (
                <p className="text-sm text-green-600">Archivo subido correctamente</p>
              )}

              {uploadedFile.status === "error" && <p className="text-sm text-red-600">{uploadedFile.error}</p>}
            </div>
          </div>

          {uploadedFile.preview && (
            <div className="mt-4">
              <img
                src={uploadedFile.preview || "/placeholder.svg"}
                alt="Preview"
                className="max-w-full h-32 object-cover rounded border"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
