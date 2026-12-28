import { useState } from 'react'
import { Alert, BulkUploadDropzone } from '@/shared/ui'
import { EXTENSION, leerArchivoReporte, type ArchivoReporte } from '../lib/archivo-reporte'

/** Subir el archivo de un reporte ya descargado (o recibido por correo) para armar la misma vista. */
export function SubirReporte({ onCargado }: { onCargado: (a: ArchivoReporte) => void }) {
  const [archivo, setArchivo] = useState('')
  const [cargado, setCargado] = useState<ArchivoReporte | null>(null)
  const [error, setError] = useState('')

  const leer = async (file: File) => {
    setArchivo(file.name)
    const datos = leerArchivoReporte(await file.text())
    setCargado(datos)
    setError(datos ? '' : 'Este archivo no es un reporte del portal. Usa el que se descarga con «Compartir» o «Descargar».')
    if (datos) onCargado(datos)
  }

  return (
    <div className="space-y-3">
      <BulkUploadDropzone fileName={archivo} disabled={false} onFile={leer} accept={`${EXTENSION},.json`} hint={`Archivo ${EXTENSION} descargado desde Reportes a medida`} prompt="Arrastra el archivo del reporte aquí, o haz clic para elegirlo" />
      {cargado && (
        <Alert variant="success" title="Reporte cargado">
          «{cargado.titulo}», de {cargado.autor}{cargado.exportado ? `, descargado el ${cargado.exportado}` : ''}. Revisa los datos de abajo y guárdalo.
        </Alert>
      )}
      {error && (
        <Alert variant="error" title="No se pudo leer el archivo">
          {error}
        </Alert>
      )}
    </div>
  )
}
