import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

/**
 * 대시보드를 이미지로 내보내기
 */
export async function exportToImage(elementId: string = 'dashboard-container') {
  try {
    const element = document.getElementById(elementId) || document.body

    // html2canvas로 캡처
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2, // 고해상도
      logging: false,
      useCORS: true
    })

    // Canvas를 Blob으로 변환
    canvas.toBlob((blob) => {
      if (!blob) {
        throw new Error('Failed to create image blob')
      }

      // 다운로드 트리거
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      const timestamp = new Date().toISOString().split('T')[0]
      link.download = `dashboard_${timestamp}.png`
      link.href = url
      link.click()

      // 메모리 정리
      URL.revokeObjectURL(url)
    })

    return { success: true }
  } catch (error) {
    console.error('Error exporting to image:', error)
    throw error
  }
}

/**
 * 대시보드를 PDF로 내보내기
 */
export async function exportToPDF(elementId: string = 'dashboard-container') {
  try {
    const element = document.getElementById(elementId) || document.body

    // html2canvas로 캡처
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
      logging: false,
      useCORS: true
    })

    // Canvas 크기
    const imgWidth = 210 // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    // jsPDF 인스턴스 생성
    const pdf = new jsPDF({
      orientation: imgHeight > imgWidth ? 'portrait' : 'landscape',
      unit: 'mm',
      format: 'a4'
    })

    // 이미지 데이터 가져오기
    const imgData = canvas.toDataURL('image/png')

    // PDF에 이미지 추가
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)

    // 파일 다운로드
    const timestamp = new Date().toISOString().split('T')[0]
    pdf.save(`dashboard_${timestamp}.pdf`)

    return { success: true }
  } catch (error) {
    console.error('Error exporting to PDF:', error)
    throw error
  }
}

/**
 * 내보내기 옵션을 선택하는 다이얼로그 표시
 */
export function showExportDialog(
  onExportImage: () => void,
  onExportPDF: () => void
) {
  // 간단한 confirm 사용 (추후 모달로 개선 가능)
  const choice = window.confirm(
    '내보내기 형식을 선택하세요:\n\n확인: PDF\n취소: 이미지 (PNG)'
  )

  if (choice) {
    onExportPDF()
  } else {
    onExportImage()
  }
}
