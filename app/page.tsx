"use client"

import { useState, useMemo } from "react"
import {
  Search,
  FileText,
  Video,
  ImageIcon,
  Download,
  Building2,
  Shield,
  Users,
  Lock,
  HelpCircle,
  Calendar,
  Tag,
  Building,
  X,
  Folder,
  Ticket,
  UserPlus,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import DocumentViewer from "@/components/document-viewer"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

const documentsByProvider = {
  "ORS (Desarrollo Interno)": {
    name: "ORS (Desarrollo Interno)",
    icon: "🏗️",
    color: "bg-green-100 text-green-800",
    categories: {
      "Sistema de Órdenes": [
        {
          id: 301,
          title: "Manual de Usuario ORS - Sistema de Órdenes",
          description: "Guía completa para el uso del sistema ORS de gestión de órdenes",
          category: "Sistema de Órdenes",
          provider: "ORS (Desarrollo Interno)",
          type: "PDF",
          version: "v3.2",
          lastUpdated: "2024-01-15",
          downloads: 156,
          keywords: ["ors", "ordenes", "sistema", "interno", "manual"],
          fileUrl: "/files/ors-manual-usuario.pdf",
          fileName: "ors-manual-usuario.pdf",
          fileSize: "4.8 MB",
        },
        {
          id: 302,
          title: "Configuración Avanzada ORS",
          description: "Configuraciones avanzadas y personalización del sistema ORS",
          category: "Sistema de Órdenes",
          provider: "ORS (Desarrollo Interno)",
          type: "PDF",
          version: "v2.1",
          lastUpdated: "2024-01-12",
          downloads: 89,
          keywords: ["ors", "configuracion", "avanzada", "personalizacion"],
          fileUrl: "/files/ors-configuracion.pdf",
          fileName: "ors-configuracion.pdf",
          fileSize: "3.2 MB",
        },
        {
          id: 307,
          title: "Tutorial ORS - Creación de Órdenes",
          description: "Video tutorial paso a paso para crear órdenes en ORS",
          category: "Sistema de Órdenes",
          provider: "ORS (Desarrollo Interno)",
          type: "Video",
          version: "v1.0",
          lastUpdated: "2024-01-08",
          downloads: 203,
          keywords: ["ors", "tutorial", "video", "ordenes", "creacion"],
          fileUrl: "/files/ors-tutorial-creacion.mp4",
          fileName: "ors-tutorial-creacion.mp4",
          fileSize: "45.2 MB",
        },
      ],
      "API y Desarrollo": [
        {
          id: 303,
          title: "API Documentation ORS",
          description: "Documentación técnica de la API del sistema ORS",
          category: "API y Desarrollo",
          provider: "ORS (Desarrollo Interno)",
          type: "PDF",
          version: "v1.8",
          lastUpdated: "2024-01-10",
          downloads: 67,
          keywords: ["ors", "api", "documentacion", "tecnica", "integracion"],
          fileUrl: "/files/ors-api-docs.pdf",
          fileName: "ors-api-docs.pdf",
          fileSize: "2.9 MB",
        },
        {
          id: 308,
          title: "Diagrama de Arquitectura ORS",
          description: "Arquitectura técnica del sistema ORS desarrollado internamente",
          category: "API y Desarrollo",
          provider: "ORS (Desarrollo Interno)",
          type: "Imagen",
          version: "v1.3",
          lastUpdated: "2024-01-07",
          downloads: 52,
          keywords: ["ors", "arquitectura", "desarrollo", "diagrama", "sistema"],
          fileUrl: "/files/ors-arquitectura.png",
          fileName: "ors-arquitectura.png",
          fileSize: "2.8 MB",
        },
      ],
    },
  },
  "Tecno Logística": {
    name: "Tecno Logística",
    icon: "🚛",
    color: "bg-blue-100 text-blue-800",
    categories: {
      "TMS - Transportation Management System": [
        {
          id: 1,
          title: "Manual de Usuario TMS",
          description: "Guía completa del Sistema de Gestión de Transporte para optimización de rutas y flota",
          category: "TMS - Transportation Management System",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v4.2",
          lastUpdated: "2024-01-20",
          downloads: 342,
          keywords: ["TMS", "transporte", "rutas", "flota", "optimizacion", "gestion"],
          fileUrl: "/files/tecno-tms-manual.pdf",
          fileName: "tecno-tms-manual.pdf",
          fileSize: "6.8 MB",
        },
        {
          id: 2,
          title: "Configuración Avanzada TMS",
          description: "Configuración de parámetros avanzados y personalización del sistema TMS",
          category: "TMS - Transportation Management System",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v3.1",
          lastUpdated: "2024-01-18",
          downloads: 198,
          keywords: ["configuracion", "parametros", "personalizacion", "TMS", "avanzado"],
          fileUrl: "/files/tecno-tms-config.pdf",
          fileName: "tecno-tms-config.pdf",
          fileSize: "4.3 MB",
        },
        {
          id: 3,
          title: "Video Tutorial - Planificación de Rutas TMS",
          description: "Tutorial paso a paso para la planificación óptima de rutas en el sistema TMS",
          category: "TMS - Transportation Management System",
          provider: "Tecno Logística",
          type: "Video",
          version: "v2.0",
          lastUpdated: "2024-01-15",
          downloads: 156,
          keywords: ["tutorial", "planificacion", "rutas", "TMS", "video"],
          fileUrl: "/files/tecno-tms-tutorial.mp4",
          fileName: "tecno-tms-tutorial.mp4",
          fileSize: "45.2 MB",
        },
      ],
      "WMS - Warehouse Management System": [
        {
          id: 4,
          title: "Manual de Usuario WMS",
          description: "Sistema de Gestión de Almacenes - Control completo de inventario y operaciones",
          category: "WMS - Warehouse Management System",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v5.1",
          lastUpdated: "2024-01-22",
          downloads: 289,
          keywords: ["WMS", "almacen", "inventario", "operaciones", "gestion", "stock"],
          fileUrl: "/files/tecno-wms-manual.pdf",
          fileName: "tecno-wms-manual.pdf",
          fileSize: "7.2 MB",
        },
        {
          id: 5,
          title: "Gestión de Inventario WMS",
          description: "Procedimientos para control de stock, recepciones y despachos en WMS",
          category: "WMS - Warehouse Management System",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v3.8",
          lastUpdated: "2024-01-19",
          downloads: 234,
          keywords: ["inventario", "stock", "recepciones", "despachos", "control"],
          fileUrl: "/files/tecno-wms-inventario.pdf",
          fileName: "tecno-wms-inventario.pdf",
          fileSize: "5.1 MB",
        },
        {
          id: 6,
          title: "Configuración de Ubicaciones WMS",
          description: "Guía para configurar zonas, ubicaciones y layout del almacén en el sistema WMS",
          category: "WMS - Warehouse Management System",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v2.6",
          lastUpdated: "2024-01-17",
          downloads: 167,
          keywords: ["ubicaciones", "zonas", "layout", "almacen", "configuracion"],
          fileUrl: "/files/tecno-wms-ubicaciones.pdf",
          fileName: "tecno-wms-ubicaciones.pdf",
          fileSize: "3.9 MB",
        },
      ],
      "T&T - Track & Trace": [
        {
          id: 7,
          title: "Manual de Seguimiento T&T",
          description: "Sistema de Trazabilidad y Seguimiento en tiempo real de envíos y operaciones",
          category: "T&T - Track & Trace",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v3.4",
          lastUpdated: "2024-01-21",
          downloads: 312,
          keywords: ["tracking", "trace", "seguimiento", "trazabilidad", "tiempo real"],
          fileUrl: "/files/tecno-tt-manual.pdf",
          fileName: "tecno-tt-manual.pdf",
          fileSize: "4.8 MB",
        },
        {
          id: 8,
          title: "Configuración de Alertas T&T",
          description: "Configuración de notificaciones y alertas automáticas en el sistema de seguimiento",
          category: "T&T - Track & Trace",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v2.3",
          lastUpdated: "2024-01-16",
          downloads: 145,
          keywords: ["alertas", "notificaciones", "automaticas", "configuracion"],
          fileUrl: "/files/tecno-tt-alertas.pdf",
          fileName: "tecno-tt-alertas.pdf",
          fileSize: "2.7 MB",
        },
        {
          id: 9,
          title: "API de Integración T&T",
          description: "Documentación técnica para integración con sistemas externos vía API",
          category: "T&T - Track & Trace",
          provider: "Tecno Logística",
          type: "PDF",
          version: "v1.9",
          lastUpdated: "2024-01-14",
          downloads: 98,
          keywords: ["API", "integracion", "sistemas", "externos", "tecnica"],
          fileUrl: "/files/tecno-tt-api.pdf",
          fileName: "tecno-tt-api.pdf",
          fileSize: "3.2 MB",
        },
      ],
    },
  },
  Centum: {
    name: "Centum",
    icon: "⚙️",
    color: "bg-purple-100 text-purple-800",
    categories: {
      "ERP Centum": [
        {
          id: 4,
          title: "Manual Completo - Centum ERP",
          description: "Documentación completa del sistema ERP Centum",
          category: "ERP Centum",
          provider: "Centum",
          type: "PDF",
          version: "v3.5",
          lastUpdated: "2024-01-14",
          downloads: 412,
          keywords: ["centum", "erp", "gestion", "empresarial"],
          fileUrl: "/files/centum-erp.pdf",
          fileName: "centum-erp.pdf",
          fileSize: "8.4 MB",
        },
        {
          id: 5,
          title: "Módulo de Contabilidad Centum",
          description: "Guía específica del módulo contable",
          category: "ERP Centum",
          provider: "Centum",
          type: "PDF",
          version: "v2.1",
          lastUpdated: "2024-01-11",
          downloads: 234,
          keywords: ["contabilidad", "finanzas", "centum", "modulo"],
          fileUrl: "/files/centum-accounting.pdf",
          fileName: "centum-accounting.pdf",
          fileSize: "4.8 MB",
        },
      ],
      "Reportes y Analytics": [
        {
          id: 6,
          title: "Generación de Reportes Centum",
          description: "Instructivo para crear reportes personalizados",
          category: "Reportes y Analytics",
          provider: "Centum",
          type: "PDF",
          version: "v1.9",
          lastUpdated: "2024-01-09",
          downloads: 167,
          keywords: ["reportes", "analytics", "dashboard", "kpi"],
          fileUrl: "/files/centum-reports.pdf",
          fileName: "centum-reports.pdf",
          fileSize: "3.6 MB",
        },
      ],
    },
  },
  SAP: {
    name: "SAP",
    icon: "💼",
    color: "bg-yellow-100 text-yellow-800",
    categories: {
      "SAP ERP": [
        {
          id: 7,
          title: "Manual de Usuario - SAP ERP",
          description: "Guía completa para el sistema ERP SAP",
          category: "SAP ERP",
          provider: "SAP",
          type: "PDF",
          version: "v4.2",
          lastUpdated: "2024-01-14",
          downloads: 456,
          keywords: ["sap", "erp", "manual", "sistema", "gestion"],
          fileUrl: "/files/sap-erp.pdf",
          fileName: "sap-erp.pdf",
          fileSize: "7.1 MB",
        },
        {
          id: 8,
          title: "Módulo de Recursos Humanos SAP",
          description: "Gestión de personal y nómina en SAP",
          category: "SAP ERP",
          provider: "SAP",
          type: "PDF",
          version: "v2.8",
          lastUpdated: "2024-01-12",
          downloads: 298,
          keywords: ["rrhh", "nomina", "personal", "sap"],
          fileUrl: "/files/sap-hr.pdf",
          fileName: "sap-hr.pdf",
          fileSize: "5.9 MB",
        },
      ],
      "SAP Finanzas": [
        {
          id: 9,
          title: "Video Tutorial - Módulo de Finanzas SAP",
          description: "Tutorial completo del módulo financiero",
          category: "SAP Finanzas",
          provider: "SAP",
          type: "Video",
          version: "v1.5",
          lastUpdated: "2024-01-08",
          downloads: 234,
          keywords: ["sap", "finanzas", "tutorial", "video", "modulo"],
          fileUrl: "/files/sap-finance.mp4",
          fileName: "sap-finance.mp4",
          fileSize: "78.3 MB",
        },
      ],
    },
  },
  Loyal: {
    name: "Loyal",
    icon: "🎯",
    color: "bg-green-100 text-green-800",
    categories: {
      "Sistema de Fidelización": [
        {
          id: 10,
          title: "Manual de Gestión de Clientes Loyal",
          description: "Administración del programa de fidelización",
          category: "Sistema de Fidelización",
          provider: "Loyal",
          type: "PDF",
          version: "v2.3",
          lastUpdated: "2024-01-13",
          downloads: 189,
          keywords: ["loyal", "fidelizacion", "clientes", "puntos"],
          fileUrl: "/files/loyal-customers.pdf",
          fileName: "loyal-customers.pdf",
          fileSize: "4.2 MB",
        },
        {
          id: 11,
          title: "Configuración de Campañas de Marketing",
          description: "Setup de campañas promocionales en Loyal",
          category: "Sistema de Fidelización",
          provider: "Loyal",
          type: "PDF",
          version: "v1.7",
          lastUpdated: "2024-01-10",
          downloads: 145,
          keywords: ["marketing", "campañas", "promociones", "loyal"],
          fileUrl: "/files/loyal-campaigns.pdf",
          fileName: "loyal-campaigns.pdf",
          fileSize: "3.8 MB",
        },
      ],
      "Analytics y Reportes": [
        {
          id: 12,
          title: "Dashboard de Métricas Loyal",
          description: "Análisis de comportamiento de clientes",
          category: "Analytics y Reportes",
          provider: "Loyal",
          type: "PDF",
          version: "v1.4",
          lastUpdated: "2024-01-07",
          downloads: 112,
          keywords: ["analytics", "metricas", "dashboard", "comportamiento"],
          fileUrl: "/files/loyal-analytics.pdf",
          fileName: "loyal-analytics.pdf",
          fileSize: "2.9 MB",
        },
      ],
    },
  },
  "CRM Dynamics": {
    name: "CRM Dynamics",
    icon: "🔄",
    color: "bg-indigo-100 text-indigo-800",
    categories: {
      "Gestión de Clientes": [
        {
          id: 13,
          title: "Manual de CRM Dynamics 365",
          description: "Gestión completa de relaciones con clientes",
          category: "Gestión de Clientes",
          provider: "CRM Dynamics",
          type: "PDF",
          version: "v3.1",
          lastUpdated: "2024-01-15",
          downloads: 367,
          keywords: ["crm", "dynamics", "clientes", "ventas"],
          fileUrl: "/files/dynamics-crm.pdf",
          fileName: "dynamics-crm.pdf",
          fileSize: "6.7 MB",
        },
        {
          id: 14,
          title: "Automatización de Procesos de Venta",
          description: "Workflows y automatización en Dynamics",
          category: "Gestión de Clientes",
          provider: "CRM Dynamics",
          type: "PDF",
          version: "v2.2",
          lastUpdated: "2024-01-11",
          downloads: 223,
          keywords: ["automatizacion", "ventas", "workflow", "procesos"],
          fileUrl: "/files/dynamics-automation.pdf",
          fileName: "dynamics-automation.pdf",
          fileSize: "4.5 MB",
        },
      ],
      "Integración y APIs": [
        {
          id: 15,
          title: "Integración con Sistemas Externos",
          description: "Conectores y APIs de Dynamics 365",
          category: "Integración y APIs",
          provider: "CRM Dynamics",
          type: "PDF",
          version: "v1.6",
          lastUpdated: "2024-01-09",
          downloads: 134,
          keywords: ["integracion", "api", "conectores", "externos"],
          fileUrl: "/files/dynamics-integration.pdf",
          fileName: "dynamics-integration.pdf",
          fileSize: "5.1 MB",
        },
      ],
    },
  },
  Quadminds: {
    name: "Quadminds",
    icon: "🧠",
    color: "bg-orange-100 text-orange-800",
    categories: {
      "Planificador de Rutas": [
        {
          id: 16,
          title: "Manual Planificador de Rutas Quadminds",
          description: "Generación automática de rutas y asignación de viajes a conductores",
          category: "Planificador de Rutas",
          provider: "Quadminds",
          type: "PDF",
          version: "v3.1",
          lastUpdated: "2024-01-14",
          downloads: 278,
          keywords: ["rutas", "optimizacion", "conductores", "planificacion", "algoritmos"],
          fileUrl: "/files/quadminds-planificador.pdf",
          fileName: "quadminds-planificador.pdf",
          fileSize: "7.3 MB",
        },
        {
          id: 17,
          title: "Video Tutorial - Optimización de Rutas",
          description: "Cómo usar algoritmos de optimización para reducir costos y tiempos",
          category: "Planificador de Rutas",
          provider: "Quadminds",
          type: "Video",
          version: "v2.0",
          lastUpdated: "2024-01-12",
          downloads: 156,
          keywords: ["optimizacion", "algoritmos", "costos", "tiempos", "tutorial"],
          fileUrl: "/files/quadminds-optimizacion.mp4",
          fileName: "quadminds-optimizacion.mp4",
          fileSize: "52.8 MB",
        },
      ],
      "Seguimiento de Rutas": [
        {
          id: 18,
          title: "Manual de Seguimiento en Tiempo Real",
          description: "Monitoreo de rutas, visitas y tareas de conductores en tiempo real",
          category: "Seguimiento de Rutas",
          provider: "Quadminds",
          type: "PDF",
          version: "v2.5",
          lastUpdated: "2024-01-10",
          downloads: 189,
          keywords: ["seguimiento", "tiempo real", "monitoreo", "conductores", "gps"],
          fileUrl: "/files/quadminds-seguimiento.pdf",
          fileName: "quadminds-seguimiento.pdf",
          fileSize: "6.2 MB",
        },
        {
          id: 19,
          title: "Gestión de ePOD y Reportes",
          description: "Manejo de pruebas de entrega electrónicas y generación de reportes",
          category: "Seguimiento de Rutas",
          provider: "Quadminds",
          type: "PDF",
          version: "v1.8",
          lastUpdated: "2024-01-08",
          downloads: 134,
          keywords: ["epod", "reportes", "entregas", "firmas", "fotos"],
          fileUrl: "/files/quadminds-epod.pdf",
          fileName: "quadminds-epod.pdf",
          fileSize: "4.7 MB",
        },
      ],
      "Torre de Control": [
        {
          id: 20,
          title: "Dashboard Torre de Control",
          description: "Tablero de control para viajes interplanta y transporte de carga",
          category: "Torre de Control",
          provider: "Quadminds",
          type: "PDF",
          version: "v2.2",
          lastUpdated: "2024-01-09",
          downloads: 167,
          keywords: ["torre control", "dashboard", "interplanta", "carga", "logistica"],
          fileUrl: "/files/quadminds-torre.pdf",
          fileName: "quadminds-torre.pdf",
          fileSize: "5.4 MB",
        },
      ],
      "Control de Emisiones": [
        {
          id: 21,
          title: "Manual Control de Emisiones CO2",
          description: "Cálculo y monitoreo de emisiones de CO2 de la flota vehicular",
          category: "Control de Emisiones",
          provider: "Quadminds",
          type: "PDF",
          version: "v1.5",
          lastUpdated: "2024-01-07",
          downloads: 98,
          keywords: ["emisiones", "co2", "sustentabilidad", "flota", "medio ambiente"],
          fileUrl: "/files/quadminds-emisiones.pdf",
          fileName: "quadminds-emisiones.pdf",
          fileSize: "3.9 MB",
        },
      ],
      "Driver App": [
        {
          id: 22,
          title: "Manual Driver App Móvil",
          description: "Aplicación móvil para conductores con seguimiento de rutas y comunicación",
          category: "Driver App",
          provider: "Quadminds",
          type: "PDF",
          version: "v3.0",
          lastUpdated: "2024-01-11",
          downloads: 245,
          keywords: ["app movil", "conductores", "whatsapp", "rutas", "comunicacion"],
          fileUrl: "/files/quadminds-driver-app.pdf",
          fileName: "quadminds-driver-app.pdf",
          fileSize: "4.1 MB",
        },
      ],
    },
  },
}

const policyDocuments = [
  {
    id: 101,
    title: "Política de Seguridad de la Información",
    description: "Normativas y procedimientos de seguridad informática",
    category: "Seguridad Informática",
    type: "PDF",
    version: "v4.0",
    lastUpdated: "2024-01-15",
    downloads: 456,
    keywords: ["politica", "seguridad", "informacion", "normativas"],
    fileUrl: "/files/security-policy.pdf",
    fileName: "security-policy.pdf",
    fileSize: "3.8 MB",
  },
  {
    id: 102,
    title: "Política de Uso de Recursos IT",
    description: "Normas para el uso adecuado de recursos tecnológicos",
    category: "Recursos Tecnológicos",
    type: "PDF",
    version: "v2.5",
    lastUpdated: "2024-01-12",
    downloads: 298,
    keywords: ["politica", "recursos", "uso", "tecnologia"],
    fileUrl: "/files/it-resources-policy.pdf",
    fileName: "it-resources-policy.pdf",
    fileSize: "2.1 MB",
  },
  {
    id: 103,
    title: "Política de Backup y Recuperación",
    description: "Procedimientos de respaldo y recuperación de datos",
    category: "Continuidad del Negocio",
    type: "PDF",
    version: "v3.2",
    lastUpdated: "2024-01-10",
    downloads: 234,
    keywords: ["politica", "backup", "recuperacion", "datos"],
    fileUrl: "/files/backup-policy.pdf",
    fileName: "backup-policy.pdf",
    fileSize: "2.7 MB",
  },
  {
    id: 104,
    title: "Política de Gestión de Accesos",
    description: "Control de accesos y permisos de usuarios",
    category: "Control de Accesos",
    type: "PDF",
    version: "v2.8",
    lastUpdated: "2024-01-08",
    downloads: 187,
    keywords: ["accesos", "permisos", "usuarios", "control"],
    fileUrl: "/files/access-policy.pdf",
    fileName: "access-policy.pdf",
    fileSize: "3.2 MB",
  },
  {
    id: 105,
    title: "Política de Desarrollo de Software",
    description: "Estándares y metodologías de desarrollo",
    category: "Desarrollo de Software",
    type: "PDF",
    version: "v1.6",
    lastUpdated: "2024-01-06",
    downloads: 145,
    keywords: ["desarrollo", "software", "metodologias", "estandares"],
    fileUrl: "/files/dev-policy.pdf",
    fileName: "dev-policy.pdf",
    fileSize: "4.1 MB",
  },
]

const itInternalDocuments = [
  {
    id: 201,
    title: "Arquitectura de Sistemas Corporativos",
    description: "Documentación técnica de la arquitectura IT",
    category: "Arquitectura de Sistemas",
    type: "PDF",
    version: "v1.9",
    lastUpdated: "2024-01-14",
    downloads: 67,
    keywords: ["arquitectura", "sistemas", "tecnico", "infraestructura"],
    fileUrl: "/files/system-architecture.pdf",
    fileName: "system-architecture.pdf",
    fileSize: "8.2 MB",
  },
  {
    id: 202,
    title: "Procedimientos de Mantenimiento de Servidores",
    description: "Guía técnica para mantenimiento de infraestructura",
    category: "Infraestructura",
    type: "PDF",
    version: "v2.3",
    lastUpdated: "2024-01-11",
    downloads: 45,
    keywords: ["servidores", "mantenimiento", "infraestructura", "tecnico"],
    fileUrl: "/files/server-maintenance.pdf",
    fileName: "server-maintenance.pdf",
    fileSize: "5.6 MB",
  },
  {
    id: 203,
    title: "Configuración de Monitoreo de Red",
    description: "Setup técnico de herramientas de monitoreo",
    category: "Monitoreo y Alertas",
    type: "PDF",
    version: "v1.4",
    lastUpdated: "2024-01-08",
    downloads: 38,
    keywords: ["monitoreo", "red", "configuracion", "herramientas"],
    fileUrl: "/files/network-monitoring.pdf",
    fileName: "network-monitoring.pdf",
    fileSize: "4.3 MB",
  },
  {
    id: 204,
    title: "Scripts de Automatización DevOps",
    description: "Colección de scripts para automatización",
    category: "DevOps y Automatización",
    type: "PDF",
    version: "v3.1",
    lastUpdated: "2024-01-13",
    downloads: 52,
    keywords: ["devops", "automatizacion", "scripts", "ci/cd"],
    fileUrl: "/files/devops-scripts.pdf",
    fileName: "devops-scripts.pdf",
    fileSize: "3.9 MB",
  },
  {
    id: 205,
    title: "Procedimientos de Seguridad Avanzada",
    description: "Protocolos de seguridad para sistemas críticos",
    category: "Seguridad Avanzada",
    type: "PDF",
    version: "v2.5",
    lastUpdated: "2024-01-09",
    downloads: 41,
    keywords: ["seguridad", "protocolos", "criticos", "avanzada"],
    fileUrl: "/files/advanced-security.pdf",
    fileName: "advanced-security.pdf",
    fileSize: "6.8 MB",
  },
  {
    id: 206,
    title: "Diagrama de Red Corporativa",
    description: "Topología completa de la red empresarial",
    category: "Infraestructura",
    type: "PDF",
    version: "v1.7",
    lastUpdated: "2024-01-07",
    downloads: 29,
    keywords: ["red", "topologia", "diagrama", "infraestructura"],
    fileUrl: "/files/network-diagram.png",
    fileName: "network-diagram.png",
    fileSize: "4.2 MB",
  },
]

const faqData = [
  {
    category: "Tickets (TK)",
    questions: [
      {
        question: "¿Cómo solicito un ticket de soporte?",
        answer:
          "Para solicitar un ticket, envía un email a soporte@empresa.com con el asunto 'TK - [Descripción breve]'. Incluye: descripción detallada del problema, sistema afectado, nivel de urgencia (Alto/Medio/Bajo), y capturas de pantalla si aplica.",
      },
      {
        question: "¿Cuáles son los tiempos de respuesta?",
        answer:
          "Urgencia Alta: 2 horas | Urgencia Media: 8 horas | Urgencia Baja: 24 horas. Los tickets se procesan de lunes a viernes de 8:00 AM a 6:00 PM.",
      },
      {
        question: "¿Cómo hago seguimiento a mi ticket?",
        answer:
          "Recibirás un número de ticket por email. Puedes hacer seguimiento respondiendo al email original o contactando a soporte@empresa.com con tu número de ticket.",
      },
    ],
  },
  {
    category: "Onboarding de Usuarios",
    questions: [
      {
        question: "¿Qué necesito para crear una cuenta nueva?",
        answer:
          "Solicita la creación de usuario enviando: nombre completo, área/departamento, cargo, email corporativo, y sistemas a los que necesita acceso. El supervisor debe aprobar la solicitud.",
      },
      {
        question: "¿Cuánto tiempo toma activar una cuenta?",
        answer:
          "Las cuentas nuevas se activan en 24-48 horas hábiles una vez aprobadas. Recibirás las credenciales temporales por email.",
      },
      {
        question: "¿Qué hacer si olvido mi contraseña?",
        answer:
          "Usa la opción 'Olvidé mi contraseña' en el sistema o contacta a IT. Por seguridad, la nueva contraseña se enviará a tu email corporativo registrado.",
      },
    ],
  },
  {
    category: "Procedimientos IT",
    questions: [
      {
        question: "¿Cómo reporto un problema de seguridad?",
        answer:
          "Los problemas de seguridad son URGENTES. Contacta inmediatamente a: seguridad@empresa.com o llama al ext. 911. No compartas detalles por canales no seguros.",
      },
      {
        question: "¿Qué hacer ante un problema de red?",
        answer:
          "1) Verifica tu conexión local, 2) Reinicia tu equipo, 3) Si persiste, reporta a IT indicando: ubicación, equipos afectados, y hora de inicio del problema.",
      },
      {
        question: "¿Cómo solicito acceso a un nuevo sistema?",
        answer:
          "Envía solicitud con: sistema requerido, justificación de negocio, nivel de acceso necesario, y aprobación de tu supervisor. IT evaluará y responderá en 2-3 días hábiles.",
      },
    ],
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState("faq")
  const [allDocuments, setAllDocuments] = useState(
    Object.values(documentsByProvider)
      .map((provider) => Object.values(provider.categories))
      .flat(2),
  )
  const [isItUser, setIsItUser] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [keywordFilter, setKeywordFilter] = useState("")
  const [viewingDocument, setViewingDocument] = useState(null)
  const [selectedDateRange, setSelectedDateRange] = useState("all")
  const [selectedSection, setSelectedSection] = useState("all")

  const providers = Object.keys(documentsByProvider)

  const departments = [
    "all",
    "Desarrollo",
    "Infraestructura",
    "Seguridad",
    "Soporte",
    "Arquitectura",
    "DevOps",
    "Monitoreo",
  ]

  const getCurrentDocuments = () => {
    switch (activeTab) {
      case "sistemas":
        return allDocuments
      case "politicas":
        return policyDocuments
      case "it-interno":
        return itInternalDocuments
      case "faq":
        return [] // FAQ no usa documentos, usa su propia estructura
      default:
        return allDocuments
    }
  }

  const filteredDocuments = useMemo(() => {
    let documents = getCurrentDocuments()

    if (activeTab === "sistemas") {
      documents = Object.values(documentsByProvider)
        .map((provider) => Object.values(provider.categories))
        .flat(2)
    } else if (activeTab === "politicas") {
      documents = policyDocuments
    } else if (activeTab === "it-interno") {
      documents = itInternalDocuments
    } else {
      documents = []
    }

    return documents.filter((doc) => {
      // Basic search match
      const searchMatch =
        searchTerm === "" ||
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.keywords.some((keyword) => keyword.toLowerCase().includes(searchTerm.toLowerCase()))

      // Type filter
      const typeMatch = selectedType === "all" || doc.type === selectedType

      // Department filter (based on category)
      const departmentMatch =
        selectedDepartment === "all" ||
        doc.category.toLowerCase().includes(selectedDepartment.toLowerCase()) ||
        doc.keywords.some((keyword) => keyword.toLowerCase().includes(selectedDepartment.toLowerCase()))

      // Date range filter
      const dateRangeMatch =
        selectedDateRange === "all" ||
        (selectedDateRange === "last-week" &&
          new Date(doc.lastUpdated) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) ||
        (selectedDateRange === "last-month" &&
          new Date(doc.lastUpdated) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) ||
        (selectedDateRange === "last-3-months" &&
          new Date(doc.lastUpdated) > new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)) ||
        (selectedDateRange === "last-year" &&
          new Date(doc.lastUpdated) > new Date(Date.now() - 365 * 24 * 60 * 60 * 1000))

      // Keyword filter
      const keywordMatch =
        keywordFilter === "" ||
        doc.keywords.some((keyword) => keyword.toLowerCase().includes(keywordFilter.toLowerCase()))

      // Section filter
      const sectionMatch =
        selectedSection === "all" ||
        (selectedSection === "sistemas" &&
          Object.values(documentsByProvider)
            .map((provider) => Object.values(provider.categories))
            .flat(2)
            .includes(doc)) ||
        (selectedSection === "politicas" && policyDocuments.includes(doc)) ||
        (selectedSection === "it-interno" && itInternalDocuments.includes(doc)) ||
        (selectedSection === "faq" && false) // FAQ no usa documentos, usa su propia estructura

      return searchMatch && typeMatch && departmentMatch && dateRangeMatch && keywordMatch && sectionMatch
    })
  }, [
    searchTerm,
    selectedType,
    selectedDepartment,
    dateFrom,
    dateTo,
    keywordFilter,
    activeTab,
    selectedDateRange,
    selectedSection,
  ])

  const sortedDocuments = useMemo(() => {
    const sorted = [...filteredDocuments]

    if (sortBy === "date") {
      sorted.sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    } else if (sortBy === "populares") {
      sorted.sort((a, b) => b.downloads - a.downloads)
    } else if (sortBy === "alfabetico") {
      sorted.sort((a, b) => a.title.localeCompare(b.title))
    }

    return sorted
  }, [filteredDocuments, sortBy])

  const filteredAndSortedDocuments = sortedDocuments

  const hasActiveFilters =
    searchTerm !== "" ||
    selectedType !== "all" ||
    selectedCategory !== "all" ||
    selectedDepartment !== "all" ||
    dateFrom !== "" ||
    dateTo !== "" ||
    keywordFilter !== "" ||
    selectedDateRange !== "all" ||
    selectedSection !== "all"

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedType("all")
    setSelectedCategory("all")
    setSelectedDepartment("all")
    setDateFrom("")
    setDateTo("")
    setKeywordFilter("")
    setSortBy("date")
    setSelectedDateRange("all")
    setSelectedSection("all")
  }

  const handleDownload = (doc) => {
    // Trigger download
    const link = document.createElement("a")
    link.href = doc.fileUrl
    link.download = doc.fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleViewDocument = (doc) => {
    setViewingDocument(doc)
  }

  const getTypeIcon = (type) => {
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

  const getTypeColor = (type) => {
    switch (type) {
      case "PDF":
        return "bg-red-100 text-red-800"
      case "Video":
        return "bg-blue-100 text-blue-800"
      case "Imagen":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const stats = useMemo(() => {
    const totalDocs = allDocuments.length
    const videoCount = allDocuments.filter((doc) => doc.type === "Video").length
    const imageCount = allDocuments.filter((doc) => doc.type === "Imagen").length
    const totalDownloads = allDocuments.reduce((acc, doc) => acc + doc.downloads, 0)

    return {
      totalDocs,
      videoCount,
      imageCount,
      totalDownloads,
    }
  }, [allDocuments])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-7 w-7 sm:h-8 sm:w-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
                <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-primary-foreground" />
              </div>
              <h1 className="text-lg sm:text-xl font-bold leading-tight">Base de Conocimiento IT</h1>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant={isItUser ? "default" : "outline"}
                onClick={() => setIsItUser(!isItUser)}
                className="gap-1.5 sm:gap-2 flex-1 sm:flex-initial text-xs sm:text-sm h-9"
              >
                <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline">{isItUser ? "Usuario IT" : "Usuario General"}</span>
                <span className="xs:hidden">{isItUser ? "IT" : "General"}</span>
              </Button>
              <Link href="/admin" className="flex-1 sm:flex-initial">
                <Button variant="outline" className="gap-1.5 sm:gap-2 w-full bg-transparent text-xs sm:text-sm h-9">
                  <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="hidden xs:inline">Panel Admin</span>
                  <span className="xs:hidden">Admin</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Docs</CardTitle>
              <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
              <div className="text-xl sm:text-2xl font-bold">{stats.totalDocs}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
              <CardTitle className="text-xs sm:text-sm font-medium">Videos</CardTitle>
              <Video className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
              <div className="text-xl sm:text-2xl font-bold">{stats.videoCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
              <CardTitle className="text-xs sm:text-sm font-medium">Imágenes</CardTitle>
              <ImageIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
              <div className="text-xl sm:text-2xl font-bold">{stats.imageCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
              <CardTitle className="text-xs sm:text-sm font-medium">Descargas</CardTitle>
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
              <div className="text-xl sm:text-2xl font-bold">{stats.totalDownloads.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Search className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            <h2 className="text-base sm:text-lg font-semibold">Búsqueda Global</h2>
          </div>

          {/* Primary Search Bar */}
          <div className="flex flex-col gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar documentación..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-10 sm:h-11"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="flex-1 sm:w-[140px] h-9 text-xs sm:text-sm">
                  <SelectValue placeholder="Ordenar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Más recientes</SelectItem>
                  <SelectItem value="populares">Más populares</SelectItem>
                  <SelectItem value="alfabetico">Alfabético</SelectItem>
                </SelectContent>
              </Select>
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="gap-1.5 sm:gap-2 bg-transparent h-9 text-xs sm:text-sm px-3"
                >
                  <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Limpiar</span>
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
            {/* Document Type Filter */}
            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <FileText className="h-3 w-3" />
                Tipo
              </Label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="h-9 text-xs sm:text-sm">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  <SelectItem value="PDF">📄 Manual/Guía</SelectItem>
                  <SelectItem value="Video">🎥 Video Tutorial</SelectItem>
                  <SelectItem value="Imagen">🖼️ Diagrama/Imagen</SelectItem>
                  <SelectItem value="FAQ">❓ FAQ</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Department Filter */}
            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <Building className="h-3 w-3" />
                Departamento
              </Label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="h-9 text-xs sm:text-sm">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Infraestructura">🖥️ Infraestructura</SelectItem>
                  <SelectItem value="Desarrollo">💻 Desarrollo</SelectItem>
                  <SelectItem value="Seguridad">🔒 Seguridad</SelectItem>
                  <SelectItem value="Soporte">🛠️ Soporte</SelectItem>
                  <SelectItem value="Redes">🌐 Redes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range Filter */}
            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Fecha
              </Label>
              <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                <SelectTrigger className="h-9 text-xs sm:text-sm">
                  <SelectValue placeholder="Cualquier fecha" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Cualquier fecha</SelectItem>
                  <SelectItem value="last-week">Última semana</SelectItem>
                  <SelectItem value="last-month">Último mes</SelectItem>
                  <SelectItem value="last-3-months">Últimos 3 meses</SelectItem>
                  <SelectItem value="last-year">Último año</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Keywords Filter */}
            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <Tag className="h-3 w-3" />
                Palabras Clave
              </Label>
              <Input
                placeholder="ej: configuración"
                value={keywordFilter}
                onChange={(e) => setKeywordFilter(e.target.value)}
                className="text-xs sm:text-sm h-9"
              />
            </div>

            {/* Section Filter */}
            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <Folder className="h-3 w-3" />
                Sección
              </Label>
              <Select value={selectedSection} onValueChange={setSelectedSection}>
                <SelectTrigger className="h-9 text-xs sm:text-sm">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="sistemas">Sistemas</SelectItem>
                  <SelectItem value="politicas">Políticas IT</SelectItem>
                  <SelectItem value="it-interno">IT Interno</SelectItem>
                  <SelectItem value="faq">FAQ</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t">
              <span className="text-xs sm:text-sm text-muted-foreground">Filtros:</span>
              {selectedType !== "all" && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  {selectedType}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedType("all")} />
                </Badge>
              )}
              {selectedDepartment !== "all" && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  {selectedDepartment}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedDepartment("all")} />
                </Badge>
              )}
              {selectedDateRange !== "all" && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  {selectedDateRange}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedDateRange("all")} />
                </Badge>
              )}
              {keywordFilter && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  "{keywordFilter}"
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setKeywordFilter("")} />
                </Badge>
              )}
              {selectedSection !== "all" && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  {selectedSection}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedSection("all")} />
                </Badge>
              )}
            </div>
          )}

          {/* Search Results Summary */}
          {(searchTerm || hasActiveFilters) && (
            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t">
              <p className="text-xs sm:text-sm text-muted-foreground">
                {filteredDocuments.length} documento{filteredDocuments.length !== 1 ? "s" : ""} encontrado
                {filteredDocuments.length !== 1 ? "s" : ""}
                {searchTerm && ` para "${searchTerm}"`}
              </p>
            </div>
          )}
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6 sm:mb-8">
          <TabsList className="w-full h-auto flex flex-wrap justify-start gap-1 p-1 bg-muted">
            <TabsTrigger
              value="faq"
              className="flex-1 min-w-[140px] sm:min-w-0 gap-1.5 sm:gap-2 text-xs sm:text-sm h-9 data-[state=active]:bg-background"
            >
              <HelpCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="truncate">FAQ</span>
            </TabsTrigger>
            <TabsTrigger
              value="sistemas"
              className="flex-1 min-w-[140px] sm:min-w-0 gap-1.5 sm:gap-2 text-xs sm:text-sm h-9 data-[state=active]:bg-background"
            >
              <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="truncate">Documentación</span>
            </TabsTrigger>
            <TabsTrigger
              value="politicas"
              className="flex-1 min-w-[140px] sm:min-w-0 gap-1.5 sm:gap-2 text-xs sm:text-sm h-9 data-[state=active]:bg-background"
            >
              <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="truncate">Políticas IT</span>
            </TabsTrigger>
            <TabsTrigger
              value="it-interno"
              disabled={!isItUser}
              className="flex-1 min-w-[140px] sm:min-w-0 gap-1.5 sm:gap-2 text-xs sm:text-sm h-9 data-[state=active]:bg-background"
            >
              <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="truncate">IT Interna</span>
              {!isItUser && <span className="text-[10px] hidden sm:inline">(Restringido)</span>}
            </TabsTrigger>
          </TabsList>

          {activeTab === "sistemas" && (
            <div className="space-y-4 sm:space-y-6 mt-4 sm:mt-6">
              {Object.entries(documentsByProvider).map(([providerKey, provider]) => {
                const providerDocs = Object.values(provider.categories).flat()
                const filteredProviderDocs = providerDocs.filter((doc) => filteredAndSortedDocuments.includes(doc))

                if (filteredProviderDocs.length === 0) return null

                return (
                  <Card key={providerKey} className="overflow-hidden">
                    <div className={`${provider.color} p-4 sm:p-6 border-b`}>
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="text-3xl sm:text-4xl shrink-0">{provider.icon}</div>
                        <div className="flex-1 min-w-0">
                          <h2 className="text-xl sm:text-2xl font-bold truncate">{provider.name}</h2>
                          <p className="text-xs sm:text-sm opacity-80 mt-1">
                            {filteredProviderDocs.length} documento{filteredProviderDocs.length !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Categories within Provider */}
                    <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
                      {Object.entries(provider.categories).map(([categoryName, categoryDocs]) => {
                        const filteredCategoryDocs = categoryDocs.filter((doc) =>
                          filteredAndSortedDocuments.includes(doc),
                        )

                        if (filteredCategoryDocs.length === 0) return null

                        return (
                          <div key={categoryName} className="space-y-3 sm:space-y-4">
                            <div className="flex items-center gap-2 sm:gap-3 pb-2 sm:pb-3 border-b">
                              <Folder className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
                              <h3 className="text-base sm:text-lg font-semibold text-foreground flex-1 min-w-0 truncate">
                                {categoryName}
                              </h3>
                              <Badge variant="secondary" className="text-xs shrink-0">
                                {filteredCategoryDocs.length}
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                              {filteredCategoryDocs.map((doc) => (
                                <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                                  <CardHeader className="pb-2 sm:pb-3 p-3 sm:p-6">
                                    <div className="flex items-start gap-2 sm:gap-3 mb-2">
                                      <div className={`p-1.5 sm:p-2 rounded-lg ${getTypeColor(doc.type)} shrink-0`}>
                                        {getTypeIcon(doc.type)}
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <CardTitle className="text-sm sm:text-base leading-tight line-clamp-2">
                                          {doc.title}
                                        </CardTitle>
                                      </div>
                                    </div>
                                  </CardHeader>
                                  <CardContent className="pt-0 p-3 sm:p-6 sm:pt-0">
                                    <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
                                      {doc.description}
                                    </p>
                                    <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground mb-3 sm:mb-4">
                                      <span className="flex items-center gap-1 truncate">
                                        <Calendar className="h-3 w-3 shrink-0" />
                                        <span className="truncate">{doc.lastUpdated}</span>
                                      </span>
                                      <Badge variant="outline" className="text-[10px] sm:text-xs shrink-0">
                                        {doc.version}
                                      </Badge>
                                    </div>
                                    <div className="flex gap-2">
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleDownload(doc)}
                                        className="flex-1 gap-1.5 h-8 text-xs"
                                      >
                                        <Download className="h-3.5 w-3.5" />
                                        <span className="hidden xs:inline">Descargar</span>
                                        <span className="xs:hidden">Bajar</span>
                                      </Button>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleViewDocument(doc)}
                                        className="flex-1 gap-1.5 h-8 text-xs"
                                      >
                                        <FileText className="h-3.5 w-3.5" />
                                        Ver
                                      </Button>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </Card>
                )
              })}

              {/* No Results Message */}
              {filteredAndSortedDocuments.length === 0 && (
                <Card className="p-8 sm:p-12 text-center">
                  <div className="flex flex-col items-center gap-3 sm:gap-4">
                    <div className="p-3 sm:p-4 rounded-full bg-muted">
                      <Search className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold mb-2">No se encontraron documentos</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Intenta ajustar los filtros de búsqueda
                      </p>
                    </div>
                    {hasActiveFilters && (
                      <Button
                        variant="outline"
                        onClick={clearFilters}
                        className="gap-2 bg-transparent text-xs sm:text-sm"
                      >
                        <X className="h-4 w-4" />
                        Limpiar Filtros
                      </Button>
                    )}
                  </div>
                </Card>
              )}
            </div>
          )}

          {activeTab !== "faq" && activeTab !== "sistemas" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
              {filteredAndSortedDocuments.map((doc) => (
                <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2 sm:pb-3 p-3 sm:p-6">
                    <div className="flex items-start gap-2 sm:gap-3 mb-2">
                      <div className={`p-1.5 sm:p-2 rounded-lg ${getTypeColor(doc.type)} shrink-0`}>
                        {getTypeIcon(doc.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-base sm:text-lg leading-tight line-clamp-2">{doc.title}</CardTitle>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-1 truncate">{doc.provider}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 p-3 sm:p-6 sm:pt-0">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
                      {doc.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground mb-3 sm:mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {doc.lastUpdated}
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        {doc.downloads}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownload(doc)}
                        className="flex-1 gap-1.5 h-8 text-xs"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span className="hidden xs:inline">Descargar</span>
                        <span className="xs:hidden">Bajar</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDocument(doc)}
                        className="flex-1 gap-1.5 h-8 text-xs"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Ver
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "faq" && (
            <div className="space-y-4 sm:space-y-8 mt-4 sm:mt-6">
              {faqData.map((category) => (
                <Card key={category.category} className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="p-1.5 sm:p-2 rounded-lg bg-blue-100 text-blue-600 shrink-0">
                      {category.category === "Tickets (TK)" && <Ticket className="h-4 w-4 sm:h-5 sm:w-5" />}
                      {category.category === "Onboarding de Usuarios" && <UserPlus className="h-4 w-4 sm:h-5 sm:w-5" />}
                      {category.category === "Procedimientos IT" && <Settings className="h-4 w-4 sm:h-5 sm:w-5" />}
                    </div>
                    <h3 className="text-base sm:text-xl font-semibold text-foreground flex-1 min-w-0 leading-tight">
                      {category.category}
                    </h3>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {category.questions.map((question, index) => (
                      <div key={index} className="border-l-4 border-blue-200 pl-3 sm:pl-4 py-2">
                        <h4 className="font-medium text-foreground mb-2 text-sm sm:text-base leading-relaxed">
                          {question.question}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{question.answer}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Tabs>
      </main>

      {/* Document Viewer Modal */}
      {viewingDocument && (
        <Dialog open={!!viewingDocument} onOpenChange={() => setViewingDocument(null)}>
          <DialogContent className="max-w-[95vw] sm:max-w-4xl max-h-[90vh] p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle className="text-base sm:text-lg leading-tight pr-8">{viewingDocument.title}</DialogTitle>
              <DialogDescription className="text-xs sm:text-sm">{viewingDocument.description}</DialogDescription>
            </DialogHeader>
            <DocumentViewer fileUrl={viewingDocument.fileUrl} fileType={viewingDocument.type} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
