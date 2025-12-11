"use client"

import { useState } from "react"
import { FileText, Video, ImageIcon, Download, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface DocumentViewerProps {
  document: {
    id: number
    title: string
    description: string
    type: string
    version: string
    category: string
    lastUpdated: string
    downloads: number
    fileUrl?: string
    fileName?: string
    fileSize?: string
  }
  isOpen: boolean
  onClose: () => void
}

export default function DocumentViewer({ document, isOpen, onClose }: DocumentViewerProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)

    // Simulate download
    setTimeout(() => {
      setIsDownloading(false)
      // In a real app, this would trigger the actual download
      console.log(`Downloading ${document.title}`)
    }, 1000)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <FileText className="h-5 w-5 text-red-600" />
      case "Video":
        return <Video className="h-5 w-5 text-blue-600" />
      case "Imagen":
        return <ImageIcon className="h-5 w-5 text-green-600" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const renderPreview = () => {
    switch (document.type) {
      case "PDF":
        return (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <FileText className="h-16 w-16 text-red-600 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground mb-4">Vista previa de PDF no disponible</p>
            <Button variant="outline" onClick={handleDownload} disabled={isDownloading}>
              {isDownloading ? "Descargando..." : "Descargar para ver"}
            </Button>
          </div>
        )

      case "Video":
        return (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <Video className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground mb-4">Reproductor de video</p>
            <div className="bg-black rounded aspect-video flex items-center justify-center">
              <Button variant="secondary">Reproducir Video</Button>
            </div>
          </div>
        )

      case "Imagen":
        return (
          <div className="bg-gray-50 rounded-lg p-4">
            <img
              src={`/abstract-geometric-shapes.png?height=400&width=600&query=${encodeURIComponent(document.title)}`}
              alt={document.title}
              className="w-full h-auto rounded border"
            />
          </div>
        )

      default:
        return (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <FileText className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Vista previa no disponible</p>
          </div>
        )
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {getTypeIcon(document.type)}
              <div>
                <DialogTitle className="text-xl">{document.title}</DialogTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline">{document.version}</Badge>
                  <Badge variant="secondary">{document.category}</Badge>
                  <span className="text-sm text-muted-foreground">{document.downloads} descargas</span>
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Descripción</h3>
            <p className="text-muted-foreground">{document.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Última actualización:</span>
              <p className="text-muted-foreground">{document.lastUpdated}</p>
            </div>
            <div>
              <span className="font-medium">Tamaño del archivo:</span>
              <p className="text-muted-foreground">{document.fileSize || "2.5 MB"}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Vista previa</h3>
            {renderPreview()}
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={handleDownload} disabled={isDownloading} className="gap-2">
              <Download className="h-4 w-4" />
              {isDownloading ? "Descargando..." : "Descargar"}
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <ExternalLink className="h-4 w-4" />
              Abrir en nueva pestaña
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
