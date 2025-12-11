"use client"

import { useState } from "react"
import {
  History,
  Download,
  RotateCcw,
  GitBranch,
  Calendar,
  User,
  FileText,
  Video,
  ImageIcon,
  Eye,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Version {
  id: string
  version: string
  createdAt: string
  author: string
  changes: string
  fileSize: string
  downloads: number
  status: "current" | "previous"
  changeType: "major" | "minor" | "patch"
}

interface VersionHistoryProps {
  documentId: number
  documentTitle: string
  documentType: string
  isOpen: boolean
  onClose: () => void
  onRestoreVersion: (versionId: string) => void
}

const mockVersions: Version[] = [
  {
    id: "v2.1",
    version: "v2.1",
    createdAt: "2024-01-15",
    author: "Juan Pérez",
    changes: "Actualización de procedimientos de seguridad y nuevas capturas de pantalla",
    fileSize: "2.5 MB",
    downloads: 245,
    status: "current",
    changeType: "minor",
  },
  {
    id: "v2.0",
    version: "v2.0",
    createdAt: "2024-01-01",
    author: "Juan Pérez",
    changes: "Reestructuración completa del manual con nueva interfaz del sistema",
    fileSize: "2.3 MB",
    downloads: 189,
    status: "previous",
    changeType: "major",
  },
  {
    id: "v1.5",
    version: "v1.5",
    createdAt: "2023-12-15",
    author: "María García",
    changes: "Corrección de errores menores y actualización de enlaces",
    fileSize: "2.1 MB",
    downloads: 156,
    status: "previous",
    changeType: "patch",
  },
  {
    id: "v1.4",
    version: "v1.4",
    createdAt: "2023-12-01",
    author: "Juan Pérez",
    changes: "Agregado nuevo módulo de reportes y actualización de FAQ",
    fileSize: "2.0 MB",
    downloads: 134,
    status: "previous",
    changeType: "minor",
  },
  {
    id: "v1.3",
    version: "v1.3",
    createdAt: "2023-11-15",
    author: "Carlos López",
    changes: "Versión inicial del manual de usuario",
    fileSize: "1.8 MB",
    downloads: 98,
    status: "previous",
    changeType: "major",
  },
]

function getTypeIcon(type: string) {
  switch (type) {
    case "PDF":
      return <FileText className="h-4 w-4 text-red-600" />
    case "Video":
      return <Video className="h-4 w-4 text-blue-600" />
    case "Imagen":
      return <ImageIcon className="h-4 w-4 text-green-600" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

function getChangeTypeColor(changeType: string) {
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

function getChangeTypeLabel(changeType: string) {
  switch (changeType) {
    case "major":
      return "Mayor"
    case "minor":
      return "Menor"
    case "patch":
      return "Parche"
    default:
      return "Cambio"
  }
}

export default function VersionHistory({
  documentId,
  documentTitle,
  documentType,
  isOpen,
  onClose,
  onRestoreVersion,
}: VersionHistoryProps) {
  const [selectedVersions, setSelectedVersions] = useState<string[]>([])
  const [isComparing, setIsComparing] = useState(false)

  const handleVersionSelect = (versionId: string) => {
    if (selectedVersions.includes(versionId)) {
      setSelectedVersions(selectedVersions.filter((id) => id !== versionId))
    } else if (selectedVersions.length < 2) {
      setSelectedVersions([...selectedVersions, versionId])
    }
  }

  const handleCompareVersions = () => {
    if (selectedVersions.length === 2) {
      setIsComparing(true)
    }
  }

  const handleRestoreVersion = (versionId: string) => {
    if (
      confirm(
        `¿Estás seguro de que quieres restaurar la versión ${versionId}? Esta acción creará una nueva versión basada en la seleccionada.`,
      )
    ) {
      onRestoreVersion(versionId)
      onClose()
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <History className="h-5 w-5" />
            <div>
              <DialogTitle>Historial de Versiones</DialogTitle>
              <DialogDescription className="flex items-center gap-2 mt-1">
                {getTypeIcon(documentType)}
                {documentTitle}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {!isComparing ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4" />
                <span className="text-sm font-medium">{mockVersions.length} versiones disponibles</span>
              </div>
              <div className="flex gap-2">
                {selectedVersions.length === 2 && (
                  <Button onClick={handleCompareVersions} variant="outline" size="sm">
                    Comparar versiones
                  </Button>
                )}
                <Button onClick={() => setSelectedVersions([])} variant="ghost" size="sm">
                  Limpiar selección
                </Button>
              </div>
            </div>

            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {mockVersions.map((version, index) => (
                  <Card
                    key={version.id}
                    className={`cursor-pointer transition-all ${
                      selectedVersions.includes(version.id) ? "ring-2 ring-primary bg-primary/5" : "hover:shadow-md"
                    }`}
                    onClick={() => handleVersionSelect(version.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge
                              variant={version.status === "current" ? "default" : "secondary"}
                              className="font-mono"
                            >
                              {version.version}
                            </Badge>
                            <Badge variant="outline" className={getChangeTypeColor(version.changeType)}>
                              {getChangeTypeLabel(version.changeType)}
                            </Badge>
                            {version.status === "current" && (
                              <Badge variant="default" className="bg-green-600">
                                Actual
                              </Badge>
                            )}
                          </div>

                          <p className="text-sm text-muted-foreground mb-3">{version.changes}</p>

                          <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(version.createdAt)}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {version.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {version.fileSize}
                            </div>
                            <div className="flex items-center gap-1">
                              <Download className="h-3 w-3" />
                              {version.downloads} descargas
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 ml-4">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Ver
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Descargar
                          </Button>
                          {version.status !== "current" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleRestoreVersion(version.id)
                              }}
                            >
                              <RotateCcw className="h-3 w-3 mr-1" />
                              Restaurar
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>

                    {index < mockVersions.length - 1 && (
                      <div className="flex justify-center pb-2">
                        <div className="w-px h-4 bg-border" />
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Comparación de Versiones</h3>
              <Button onClick={() => setIsComparing(false)} variant="outline" size="sm">
                Volver al historial
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {selectedVersions.map((versionId) => {
                const version = mockVersions.find((v) => v.id === versionId)
                if (!version) return null

                return (
                  <Card key={versionId}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono">
                          {version.version}
                        </Badge>
                        {version.status === "current" && (
                          <Badge variant="default" className="bg-green-600">
                            Actual
                          </Badge>
                        )}
                      </CardTitle>
                      <CardDescription>
                        {formatDate(version.createdAt)} por {version.author}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-sm mb-1">Cambios:</h4>
                          <p className="text-sm text-muted-foreground">{version.changes}</p>
                        </div>

                        <Separator />

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="font-medium">Tamaño:</span>
                            <p className="text-muted-foreground">{version.fileSize}</p>
                          </div>
                          <div>
                            <span className="font-medium">Descargas:</span>
                            <p className="text-muted-foreground">{version.downloads}</p>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Eye className="h-3 w-3 mr-1" />
                            Ver
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Download className="h-3 w-3 mr-1" />
                            Descargar
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowRight className="h-4 w-4" />
                  <span className="font-medium text-sm">Diferencias principales:</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1 ml-6">
                  <li>• Actualización de capturas de pantalla en la sección 3.2</li>
                  <li>• Nuevos procedimientos de seguridad agregados</li>
                  <li>• Corrección de enlaces rotos en el índice</li>
                  <li>• Mejoras en el formato y legibilidad</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
