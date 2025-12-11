"use client"

import { useState } from "react"
import { Plus, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import FileUpload from "@/components/file-upload"

interface NewVersionDialogProps {
  isOpen: boolean
  onClose: () => void
  onCreateVersion: (versionData: any) => void
  currentDocument: {
    id: number
    title: string
    version: string
    type: string
  } | null
}

export default function NewVersionDialog({ isOpen, onClose, onCreateVersion, currentDocument }: NewVersionDialogProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [versionData, setVersionData] = useState({
    version: "",
    changeType: "minor" as "major" | "minor" | "patch",
    changes: "",
    author: "Admin",
  })

  const handleFileSelect = (file: File, preview: string | null) => {
    setUploadedFile(file)
  }

  const generateNextVersion = (currentVersion: string, changeType: string) => {
    const versionParts = currentVersion.replace("v", "").split(".")
    const major = Number.parseInt(versionParts[0] || "1")
    const minor = Number.parseInt(versionParts[1] || "0")
    const patch = Number.parseInt(versionParts[2] || "0")

    switch (changeType) {
      case "major":
        return `v${major + 1}.0.0`
      case "minor":
        return `v${major}.${minor + 1}.0`
      case "patch":
        return `v${major}.${minor}.${patch + 1}`
      default:
        return `v${major}.${minor}.${patch + 1}`
    }
  }

  const handleChangeTypeChange = (changeType: string) => {
    setVersionData((prev) => ({
      ...prev,
      changeType: changeType as "major" | "minor" | "patch",
      version: currentDocument ? generateNextVersion(currentDocument.version, changeType) : "",
    }))
  }

  const handleCreateVersion = () => {
    if (versionData.version && versionData.changes && uploadedFile && currentDocument) {
      const newVersion = {
        ...versionData,
        documentId: currentDocument.id,
        file: uploadedFile,
        fileSize: `${(uploadedFile.size / (1024 * 1024)).toFixed(1)} MB`,
        createdAt: new Date().toISOString().split("T")[0],
      }

      onCreateVersion(newVersion)

      // Reset form
      setVersionData({
        version: "",
        changeType: "minor",
        changes: "",
        author: "Admin",
      })
      setUploadedFile(null)
      onClose()
    }
  }

  const getAcceptedTypes = () => {
    return [
      "application/pdf",
      "video/mp4",
      "video/avi",
      "video/mov",
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
    ]
  }

  const getChangeTypeDescription = (changeType: string) => {
    switch (changeType) {
      case "major":
        return "Cambios significativos, nuevas funcionalidades importantes"
      case "minor":
        return "Nuevas características, mejoras menores"
      case "patch":
        return "Correcciones de errores, actualizaciones menores"
      default:
        return ""
    }
  }

  const getChangeTypeColor = (changeType: string) => {
    switch (changeType) {
      case "major":
        return "bg-red-100 text-red-800"
      case "minor":
        return "bg-blue-100 text-blue-800"
      case "patch":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GitBranch className="h-5 w-5" />
            Nueva Versión
          </DialogTitle>
          <DialogDescription>Crear una nueva versión de "{currentDocument?.title}"</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Versión actual:</p>
                <Badge variant="outline" className="font-mono mt-1">
                  {currentDocument?.version}
                </Badge>
              </div>
              <div>
                <p className="font-medium">Nueva versión:</p>
                <Badge
                  variant="outline"
                  className={`font-mono mt-1 ${versionData.version ? getChangeTypeColor(versionData.changeType) : ""}`}
                >
                  {versionData.version || "Selecciona tipo de cambio"}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="changeType">Tipo de cambio</Label>
              <Select value={versionData.changeType} onValueChange={handleChangeTypeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo de cambio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patch">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        Parche
                      </Badge>
                      <span className="text-sm">Correcciones menores</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="minor">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-blue-100 text-blue-800">
                        Menor
                      </Badge>
                      <span className="text-sm">Nuevas características</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="major">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-red-100 text-red-800">
                        Mayor
                      </Badge>
                      <span className="text-sm">Cambios significativos</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">{getChangeTypeDescription(versionData.changeType)}</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="version">Número de versión</Label>
              <Input
                id="version"
                value={versionData.version}
                onChange={(e) => setVersionData((prev) => ({ ...prev, version: e.target.value }))}
                placeholder="v1.0.0"
                className="font-mono"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="changes">Descripción de cambios</Label>
              <Textarea
                id="changes"
                value={versionData.changes}
                onChange={(e) => setVersionData((prev) => ({ ...prev, changes: e.target.value }))}
                placeholder="Describe los cambios realizados en esta versión..."
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Archivo actualizado</Label>
              <FileUpload
                onFileSelect={handleFileSelect}
                acceptedTypes={getAcceptedTypes()}
                maxSize={50}
                currentFile={uploadedFile}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              onClick={handleCreateVersion}
              disabled={!versionData.version || !versionData.changes || !uploadedFile}
            >
              <Plus className="h-4 w-4 mr-2" />
              Crear Versión
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
